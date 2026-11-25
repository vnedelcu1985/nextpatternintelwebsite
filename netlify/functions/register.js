'use strict';

const {
  cleanSingleLine,
  cleanMultiLine,
  isValidEmail,
  parseSubmission,
  evaluateSpamSignals,
  getMailConfig,
  formatBookingLines,
  deliverMailPair,
  jsonResponse,
  redirectResponse
} = require('./lib/form-utils');
const { renderRegisterErrorHtml } = require('./lib/nojs-pages');

const SESSION_DATES = [
  'February 8, 2027',
  'February 9, 2027'
];

function normalizeSessionDate(raw) {
  const s = cleanSingleLine(raw, 40).toLowerCase();
  if (s === 'february 8, 2027' || s === 'feb-8') return 'February 8, 2027';
  if (s === 'february 9, 2027' || s === 'feb-9') return 'February 9, 2027';
  return '';
}

function dateSlug(label) {
  return label === 'February 8, 2027' ? 'feb-8' : label === 'February 9, 2027' ? 'feb-9' : '';
}

function validateRegistration(data) {
  const values = {
    sessionDate: normalizeSessionDate(data.sessionDate || data.date),
    name: cleanSingleLine(data.name, 120),
    email: cleanSingleLine(data.email, 254),
    organization: cleanSingleLine(data.organization || data.org, 160),
    role: cleanSingleLine(data.role, 120),
    phone: cleanSingleLine(data.phone, 40),
    message: cleanMultiLine(data.message, 500)
  };
  const fieldErrors = {};
  if (!values.sessionDate) fieldErrors.sessionDate = 'Select February 8 or February 9, 2027.';
  if (!values.name) fieldErrors.name = 'Add your name.';
  if (!values.email) fieldErrors.email = 'Add your email address.';
  else if (!isValidEmail(values.email)) fieldErrors.email = 'Check your email address (for example name@company.com).';
  if (!values.organization) fieldErrors.organization = 'Add your organization.';
  if (!values.role) fieldErrors.role = 'Add your role and title.';
  if (!values.message) fieldErrors.message = 'Share a sentence or two about what’s top of mind for you.';
  return { values, fieldErrors, ok: Object.keys(fieldErrors).length === 0 };
}

function createRegisterHandler({ mailer, rateStore } = {}) {
  return async function handler(event) {
    if ((event.httpMethod || 'GET').toUpperCase() !== 'POST') {
      return jsonResponse(405, { ok: false, error: 'Method not allowed' });
    }

    const eventName = cleanSingleLine(process.env.EVENT_NAME || 'The Architecture of Leadership', 120) || 'The Architecture of Leadership';
    const eventLocation = cleanSingleLine(process.env.EVENT_LOCATION || 'Le Germain Hotel, Toronto', 120) || 'Le Germain Hotel, Toronto';
    const eventFee = cleanSingleLine(process.env.EVENT_FEE || '$1,800 plus HST per participant', 120) || '$1,800 plus HST per participant';

    const { headers, data, wantsJson } = parseSubmission(event);
    const config = getMailConfig(process.env);
    const spam = evaluateSpamSignals({ data, headers, env: process.env, rateStore });

    if (!spam.ok) {
      if (wantsJson) {
        return jsonResponse(200, { ok: true, accepted: false, redirect: '/register/thanks/' });
      }
      return redirectResponse('/register/thanks/');
    }

    const { values, fieldErrors, ok } = validateRegistration(data);
    if (!ok) {
      if (wantsJson) {
        return jsonResponse(400, { ok: false, error: 'Please check the highlighted fields below.', fieldErrors });
      }
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        body: renderRegisterErrorHtml({ values, fieldErrors, formError: 'Please check the highlighted fields below.', eventName })
      };
    }

    const nowStr = new Date().toISOString();
    const teamText = [
      `New registration: ${eventName}`,
      '',
      `Event: ${eventName}`,
      `Preferred session date: ${values.sessionDate} (one-day session)`,
      `Location: ${eventLocation}`,
      `Fee: ${eventFee}`,
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Organization: ${values.organization}`,
      `Role and title: ${values.role}`,
      `Phone: ${values.phone || '(not provided)'}`,
      '',
      'What’s top of mind for you?:',
      values.message,
      '',
      `Submitted: ${nowStr}`
    ].join('\n');

    const visitorText = [
      `Hi ${values.name},`,
      '',
      `Thank you for registering for ${eventName} (${values.sessionDate} at ${eventLocation}). We’re glad you’re interested.`,
      '',
      'The next step is a short 15-minute call, so we can understand what’s top of mind for you and make sure the session fits. Pick a time with either of us:',
      '',
      formatBookingLines(config.oksanaBookingUrl, config.valentinBookingUrl),
      '',
      `The fee is ${eventFee}. After the call, we’ll send you an invoice and payment instructions. Nothing is charged online.`,
      '',
      'Talk soon,',
      'Oksana Niedzielski and Valentin Nedelcu',
      'Next Pattern Intel'
    ].join('\n');

    try {
      await deliverMailPair({
        config,
        mailer,
        teamMessage: {
          to: config.notifyEmails,
          replyTo: values.email,
          subject: `New registration: ${eventName} — ${values.name}, ${values.organization}`,
          text: teamText
        },
        visitorMessage: {
          to: values.email,
          replyTo: config.replyToTeam,
          subject: `Thanks for registering for ${eventName}`,
          text: visitorText
        }
      });
    } catch (err) {
      const msg = err && err.code === 'MAIL_NOT_CONFIGURED'
        ? 'Registration email delivery is still being connected. Please email info@nextpatternintel.com directly to hold your seat.'
        : 'We couldn’t complete your registration right now. Please try again or email info@nextpatternintel.com.';
      if (wantsJson) {
        return jsonResponse(err && err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 502, { ok: false, error: msg });
      }
      return {
        statusCode: err && err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 502,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        body: renderRegisterErrorHtml({ values, formError: msg, eventName })
      };
    }

    const slug = dateSlug(values.sessionDate);
    const thanksUrl = slug ? `/register/thanks/?date=${slug}` : '/register/thanks/';
    if (wantsJson) {
      return jsonResponse(200, { ok: true, redirect: thanksUrl, sessionDate: values.sessionDate });
    }
    return redirectResponse(thanksUrl);
  };
}

exports.createRegisterHandler = createRegisterHandler;
exports.validateRegistration = validateRegistration;
exports.SESSION_DATES = SESSION_DATES;
exports.handler = createRegisterHandler();
