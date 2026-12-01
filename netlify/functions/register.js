'use strict';

const {
  cleanSingleLine,
  cleanMultiLine,
  isValidEmail,
  parseSubmission,
  evaluateSpamSignals,
  getMailConfig,
  deliverMailPair,
  jsonResponse,
  redirectResponse
} = require('./lib/form-utils');
const { renderRegisterErrorHtml } = require('./lib/nojs-pages');

// Flip MULTI_DATE to true and add a second string to SESSION_DATES if a second date opens later.
const MULTI_DATE = false;
const SESSION_DATES = [
  'Tuesday, February 9, 2027'
];
const EVENT_TIME = '8:30 a.m. to 4:30 p.m.';

function normalizeSessionDate(raw) {
  if (!MULTI_DATE) return SESSION_DATES[0];
  const s = cleanSingleLine(raw, 60).toLowerCase();
  const match = SESSION_DATES.find((d) => d.toLowerCase() === s);
  if (match) return match;
  if (s === 'february 9, 2027' || s === 'feb-9') return 'Tuesday, February 9, 2027';
  return '';
}

function dateSlug(label) {
  return label === 'Tuesday, February 9, 2027' ? 'feb-9' : '';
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
  if (MULTI_DATE && !values.sessionDate) fieldErrors.sessionDate = 'Select an available date.';
  if (!values.name) fieldErrors.name = 'Add your name.';
  if (!values.email) fieldErrors.email = 'Add your email address.';
  else if (!isValidEmail(values.email)) fieldErrors.email = 'Check your email address (for example name@company.com).';
  if (!values.role) fieldErrors.role = 'Add your role and title.';
  if (!values.message) fieldErrors.message = 'Share a sentence or two about what’s top of mind for you.';
  return { values, fieldErrors, ok: Object.keys(fieldErrors).length === 0 };
}

function createRegisterHandler({ mailer, rateStore } = {}) {
  return async function handler(event) {
    if ((event.httpMethod || 'GET').toUpperCase() !== 'POST') {
      return jsonResponse(405, { ok: false, error: 'Method not allowed' });
    }

    const { headers, data, wantsJson } = parseSubmission(event);
    const config = getMailConfig(process.env);
    const eventName = cleanSingleLine(process.env.EVENT_NAME || 'The Architecture of Leadership', 120);
    const eventLocation = cleanSingleLine(process.env.EVENT_LOCATION || 'Le Germain Maple Leaf Square, Toronto', 120);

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
        return jsonResponse(400, {
          ok: false,
          error: 'Please check the highlighted fields below.',
          fieldErrors
        });
      }
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        body: renderRegisterErrorHtml({ values, fieldErrors, formError: 'Please check the highlighted fields below.', eventName })
      };
    }

    const nowStr = new Date().toISOString();
    const teamText = [
      'New invitation request received via nextpatternintel.com',
      '',
      `Event: ${eventName}`,
      `Date: ${values.sessionDate}, ${EVENT_TIME} (${eventLocation})`,
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Organisation: ${values.organization}`,
      `Role and title: ${values.role}`,
      `Phone: ${values.phone || '(not provided)'}`,
      '',
      'What’s top of mind for you?:',
      values.message,
      '',
      `Submitted: ${nowStr}`
    ].join('\n');

    const who = values.organization ? `${values.name}, ${values.organization}` : values.name;

    const oBooking = config.oksanaBookingUrl || '[Online booking link coming soon — we will follow up by email]';
    const vBooking = config.valentinBookingUrl || '[Online booking link coming soon — we will follow up by email]';

    const visitorText = [
      `Hi ${values.name},`,
      '',
      `Thank you for your interest in ${eventName}. The table is limited to up to eight leaders, so we start with a short conversation to make sure it’s the right fit for you.`,
      '',
      'Book a 15-minute call with either of us:',
      '',
      `Book with Oksana: ${oBooking}`,
      `Book with Valentin: ${vBooking}`,
      '',
      `If it’s a fit, we’ll send your invitation for ${values.sessionDate} (${EVENT_TIME}), with the invoice and payment instructions. The fee is $1,800 plus HST, and nothing is charged until you’re invited.`,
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
          subject: `New invitation request: ${eventName} — ${who}`,
          text: teamText
        },
        visitorMessage: {
          to: values.email,
          replyTo: config.replyToTeam,
          subject: `Thanks for your interest in ${eventName}`,
          text: visitorText
        }
      });
    } catch (err) {
      const msg = err && err.code === 'MAIL_NOT_CONFIGURED'
        ? 'Email delivery for invitation requests is still being connected. Please email info@nextpatternintel.com directly.'
        : 'We couldn’t send your request right now. Please try again or email info@nextpatternintel.com.';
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
