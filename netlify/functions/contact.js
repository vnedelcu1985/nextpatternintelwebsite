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
  'The Alignment Assessment',
  'The Dialogue series',
  'The Sensing and Shaping series',
  'General enquiry'
];

function normalizeReason(raw) {
  const cleaned = cleanSingleLine(raw, 100);
  const canon = cleaned.replace(/'/g, '’').toLowerCase();
  if (canon === 'assessment' || canon === 'alignment assessment') return 'The Alignment Assessment';
  if (canon === 'dialogue') return 'The Dialogue series';
  if (canon === 'sensing' || canon === 'workshops' || canon === 'sensing and shaping') return 'The Sensing and Shaping series';
  if (canon === 'general') return 'General enquiry';
  return VALID_REASONS.find((r) => r.toLowerCase() === canon) || '';
}

function normalizeLens(raw) {
  const s = cleanSingleLine(raw, 40).replace(/'/g, '’').toLowerCase();
  if (s === 'stuck' || s === 'we’re stuck') return 'stuck';
  if (s === 'grow' || s === 'ready to grow' || s === 'we’re ready to grow' || s === 'ready-to-grow') return 'grow';
  return '';
}

function validateContact(data) {
  const reason = normalizeReason(data.reason);
  const isAssessment = reason === 'The Alignment Assessment';
  const values = {
    name: cleanSingleLine(data.name, 120),
    email: cleanSingleLine(data.email, 254),
    organization: cleanSingleLine(data.organization || data.org, 160),
    role: cleanSingleLine(data.role, 120),
    phone: cleanSingleLine(data.phone, 40),
    reason,
    assessmentLens: isAssessment ? normalizeLens(data.assessmentLens || data.lens) : '',
    message: cleanMultiLine(data.message, 1000)
  };
  const fieldErrors = {};
  if (!values.name) fieldErrors.name = 'Add your name.';
  if (!values.email) fieldErrors.email = 'Add your email so we can reply.';
  else if (!isValidEmail(values.email)) fieldErrors.email = 'Check your email address (for example name@company.com).';
  if (!values.organization) fieldErrors.organization = 'Add your organization.';
  if (!values.reason) fieldErrors.reason = 'Choose what brings you here.';
  if (isAssessment && !values.assessmentLens) fieldErrors.assessmentLens = 'Choose which sounds like you.';
  if (!values.message) fieldErrors.message = 'Tell us a little about what’s on your mind.';
  return { values, fieldErrors, ok: Object.keys(fieldErrors).length === 0 };
}

function buildReplies(values, config) {
  const isAssessment = values.reason === 'The Alignment Assessment';
  const isEvent = values.reason === 'The Dialogue series' || values.reason === 'The Sensing and Shaping series';
  const lensText = values.assessmentLens === 'grow' ? 'ready to grow' : 'stuck';
  const lensDisplay = values.assessmentLens === 'grow' ? 'We’re ready to grow' : 'We’re stuck';

  const nowStr = new Date().toISOString();
  const teamLines = [
    isAssessment
      ? 'New Alignment Assessment request received via nextpatternintel.com'
      : 'New enquiry received via nextpatternintel.com',
    '',
    `Your name: ${values.name}`,
    `Email: ${values.email}`,
    `Organization: ${values.organization}`,
    `Role or title: ${values.role || '(not provided)'}`,
    `Phone: ${values.phone || '(not provided)'}`,
    `What brings you here?: ${values.reason}`
  ];
  if (isAssessment) teamLines.push(`Which sounds like you?: ${lensDisplay}`);
  teamLines.push('', 'What’s on your mind?:', values.message, '', `Submitted: ${nowStr}`);

  const teamSubject = isAssessment
    ? `Assessment request (${lensText}): ${values.name}, ${values.organization}`
    : `New enquiry: ${values.reason} — ${values.name}, ${values.organization}`;

  let visitorSubject;
  let visitorText;
  if (isAssessment) {
    visitorSubject = 'Your Alignment Assessment request';
    visitorText = [
      `Hi ${values.name},`,
      '',
      'Thank you for requesting the Alignment Assessment. Everything we do starts with understanding, so within one business day we’ll send you a short questionnaire about your organization.',
      '',
      'Once it’s back, you’re welcome to book a free 15 to 30-minute conversation with us, and we’ll share the scope and fee for the four weeks.',
      '',
      'Talk soon,',
      'Oksana Niedzielski and Valentin Nedelcu',
      'Next Pattern Intel'
    ].join('\n');
  } else if (isEvent) {
    visitorSubject = 'Thanks for reaching out to Next Pattern Intel';
    visitorText = [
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
  } else {
    visitorSubject = 'Thanks for reaching out to Next Pattern Intel';
    visitorText = [
      `Hi ${values.name},`,
      '',
      'Thank you for getting in touch. We’ve received your note, and one of us will reply within two business days.',
      '',
      'Oksana Niedzielski and Valentin Nedelcu',
      'Next Pattern Intel'
    ].join('\n');
  }

  return {
    teamSubject,
    teamText: teamLines.join('\n'),
    visitorSubject,
    visitorText,
    isEvent
  };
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
      const silentReason = normalizeReason(data.reason);
      if (wantsJson) {
        return jsonResponse(200, {
          ok: true,
          accepted: false,
          reason: silentReason,
          bookingUrls: { oksana: config.oksanaBookingUrl, valentin: config.valentinBookingUrl }
        });
      }
      const fallbackName = cleanSingleLine(data.name, 120) || 'there';
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        body: renderContactThanksHtml({
          name: fallbackName,
          reason: silentReason,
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

    const { teamSubject, teamText, visitorSubject, visitorText } = buildReplies(values, config);

    try {
      await deliverMailPair({
        config,
        mailer,
        teamMessage: {
          to: config.notifyEmails,
          replyTo: values.email,
          subject: teamSubject,
          text: teamText
        },
        visitorMessage: {
          to: values.email,
          replyTo: config.replyToTeam,
          subject: visitorSubject,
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
        reason: values.reason,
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
        reason: values.reason,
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
