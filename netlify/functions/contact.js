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
  jsonResponse
} = require('./lib/form-utils');
const { renderContactErrorHtml, renderContactThanksHtml } = require('./lib/nojs-pages');

const VALID_REASONS = [
  'Our organization feels stuck',
  'We’re ready to grow',
  'The Dialogue series',
  'The Sensing and Shaping series',
  'General enquiry'
];

function normalizeReason(raw) {
  const cleaned = cleanSingleLine(raw, 100);
  const canon = cleaned.replace(/'/g, '’');
  return VALID_REASONS.find((r) => r.toLowerCase() === canon.toLowerCase()) || '';
}

function validateContact(data) {
  const values = {
    name: cleanSingleLine(data.name, 120),
    email: cleanSingleLine(data.email, 254),
    organization: cleanSingleLine(data.organization || data.org, 160),
    role: cleanSingleLine(data.role, 120),
    phone: cleanSingleLine(data.phone, 40),
    reason: normalizeReason(data.reason),
    message: cleanMultiLine(data.message, 1000)
  };
  const fieldErrors = {};
  if (!values.name) fieldErrors.name = 'Add your name.';
  if (!values.email) fieldErrors.email = 'Add your email so we can reply.';
  else if (!isValidEmail(values.email)) fieldErrors.email = 'Check your email address (for example name@company.com).';
  if (!values.organization) fieldErrors.organization = 'Add your organization.';
  if (!values.reason) fieldErrors.reason = 'Choose what brings you here.';
  if (!values.message) fieldErrors.message = 'Tell us a little about what’s on your mind.';
  return { values, fieldErrors, ok: Object.keys(fieldErrors).length === 0 };
}

function createContactHandler({ mailer, rateStore } = {}) {
  return async function handler(event) {
    if ((event.httpMethod || 'GET').toUpperCase() !== 'POST') {
      return jsonResponse(405, { ok: false, error: 'Method not allowed' });
    }

    const { headers, data, wantsJson } = parseSubmission(event);
    const config = getMailConfig(process.env);
    const spam = evaluateSpamSignals({ data, headers, env: process.env, rateStore });

    if (!spam.ok) {
      if (wantsJson) {
        return jsonResponse(200, {
          ok: true,
          accepted: false,
          bookingUrls: { oksana: config.oksanaBookingUrl, valentin: config.valentinBookingUrl }
        });
      }
      const fallbackName = cleanSingleLine(data.name, 120) || 'there';
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        body: renderContactThanksHtml({
          name: fallbackName,
          oksanaUrl: config.oksanaBookingUrl,
          valentinUrl: config.valentinBookingUrl
        })
      };
    }

    const { values, fieldErrors, ok } = validateContact(data);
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
        body: renderContactErrorHtml({ values, fieldErrors, formError: 'Please check the highlighted fields below.' })
      };
    }

    const nowStr = new Date().toISOString();
    const teamText = [
      'New enquiry received via nextpatternintel.com',
      '',
      `Your name: ${values.name}`,
      `Email: ${values.email}`,
      `Organization: ${values.organization}`,
      `Role or title: ${values.role || '(not provided)'}`,
      `Phone: ${values.phone || '(not provided)'}`,
      `What brings you here?: ${values.reason}`,
      '',
      'What’s on your mind?:',
      values.message,
      '',
      `Submitted: ${nowStr}`
    ].join('\n');

    const visitorText = [
      `Hi ${values.name},`,
      '',
      `Thank you for getting in touch. We’ve received your note about “${values.reason}”, and one of us will reply within two business days.`,
      '',
      'If you’d like to talk sooner, you can book a short call with either of us:',
      '',
      formatBookingLines(config.oksanaBookingUrl, config.valentinBookingUrl),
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
          subject: `New enquiry: ${values.reason} — ${values.name}, ${values.organization}`,
          text: teamText
        },
        visitorMessage: {
          to: values.email,
          replyTo: config.replyToTeam,
          subject: 'Thanks for reaching out to Next Pattern Intel',
          text: visitorText
        }
      });
    } catch (err) {
      const msg = err && err.code === 'MAIL_NOT_CONFIGURED'
        ? 'The form email service is still being connected. Please email info@nextpatternintel.com directly for now.'
        : 'We couldn’t send your message right now. Please try again or email info@nextpatternintel.com.';
      if (wantsJson) {
        return jsonResponse(err && err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 502, { ok: false, error: msg });
      }
      return {
        statusCode: err && err.code === 'MAIL_NOT_CONFIGURED' ? 503 : 502,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        body: renderContactErrorHtml({ values, formError: msg })
      };
    }

    if (wantsJson) {
      return jsonResponse(200, {
        ok: true,
        name: values.name,
        bookingUrls: {
          oksana: config.oksanaBookingUrl,
          valentin: config.valentinBookingUrl
        }
      });
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
      body: renderContactThanksHtml({
        name: values.name,
        oksanaUrl: config.oksanaBookingUrl,
        valentinUrl: config.valentinBookingUrl
      })
    };
  };
}

exports.createContactHandler = createContactHandler;
exports.validateContact = validateContact;
exports.VALID_REASONS = VALID_REASONS;
exports.handler = createContactHandler();
