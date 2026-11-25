'use strict';

const crypto = require('node:crypto');
const querystring = require('node:querystring');
const { sendViaSmtp, hasControlChars, extractAddress } = require('./smtp');

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;
const MIN_ELAPSED_MS = 3000;
const MAX_CLOCK_DRIFT_MS = 7 * 24 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 5;
const MAX_RATE_KEYS = 2000;

const rateBuckets = new Map();

function stripHtml(val) {
  let s = String(val == null ? '' : val);
  let prev;
  do {
    prev = s;
    s = s.replace(/<[^>]*>/g, '');
  } while (s !== prev);
  return s.replace(/[<>]/g, '');
}

function cleanSingleLine(val, maxLen) {
  return stripHtml(val).replace(/[\r\n\t\0]+/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(val, maxLen) {
  return stripHtml(val)
    .replace(/\r\n/g, '\n')
    .replace(/[\r\0]/g, '\n')
    .replace(/\t/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(val) {
  const s = String(val || '').trim();
  if (!s || s.length > 254 || hasControlChars(s)) return false;
  return EMAIL_RE.test(s);
}

function escapeHtml(val) {
  return String(val == null ? '' : val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSigningSecret(env = process.env) {
  if (env.FORM_SIGNING_SECRET) return String(env.FORM_SIGNING_SECRET);
  if (env.SMTP_PASS) return crypto.createHmac('sha256', 'npi-guard-v1').update(String(env.SMTP_PASS)).digest('hex');
  return crypto
    .createHash('sha256')
    .update(String(env.SITE_ID || env.URL || 'nextpatternintel-form-guard-v1'))
    .digest('hex');
}

function signTimestamp(ts, secret) {
  const tsStr = String(Math.floor(Number(ts) || 0));
  const sig = crypto.createHmac('sha256', secret).update(tsStr).digest('base64url').slice(0, 22);
  return `${tsStr}.${sig}`;
}

function verifyTimestampToken(token, secret, now = Date.now()) {
  if (!token || typeof token !== 'string') return { valid: false, elapsedMs: -1 };
  const parts = token.trim().split('.');
  if (parts.length !== 2) return { valid: false, elapsedMs: -1 };
  const [tsStr, sig] = parts;
  if (!/^\d+$/.test(tsStr) || !sig) return { valid: false, elapsedMs: -1 };
  const expected = crypto.createHmac('sha256', secret).update(tsStr).digest('base64url').slice(0, 22);
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, elapsedMs: -1 };
  }
  const ts = Number(tsStr);
  return { valid: true, elapsedMs: now - ts };
}

function parseCookies(cookieHeader) {
  const out = Object.create(null);
  const raw = String(cookieHeader || '');
  if (!raw) return out;
  for (const part of raw.split(';')) {
    const eq = part.indexOf('=');
    if (eq <= 0) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    if (!Object.prototype.hasOwnProperty.call(out, k)) {
      try { out[k] = decodeURIComponent(v); } catch (_) { out[k] = v; }
    }
  }
  return out;
}

function parseSubmission(event) {
  const headers = Object.create(null);
  for (const [k, v] of Object.entries(event.headers || {})) {
    headers[k.toLowerCase()] = v;
  }
  let rawBody = event.body || '';
  if (event.isBase64Encoded && rawBody) {
    rawBody = Buffer.from(rawBody, 'base64').toString('utf8');
  }
  const ctype = String(headers['content-type'] || '').toLowerCase();
  let data = {};
  if (ctype.includes('application/json')) {
    try {
      const parsed = JSON.parse(rawBody || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) data = parsed;
    } catch (_) {
      data = {};
    }
  } else {
    data = querystring.parse(rawBody || '');
  }
  const accept = String(headers['accept'] || '').toLowerCase();
  const wantsJson = ctype.includes('application/json') || accept.includes('application/json');
  return { headers, data, wantsJson };
}

function getClientIp(headers) {
  const nfIp = String(headers['x-nf-client-connection-ip'] || '').trim();
  if (nfIp) return nfIp;
  const xff = String(headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xff || 'unknown';
}

function hashIp(ip, secret) {
  return crypto.createHmac('sha256', secret).update(String(ip || 'unknown')).digest('hex').slice(0, 32);
}

function checkAndRecordRateLimit(ip, secret, now = Date.now(), store = rateBuckets) {
  const key = hashIp(ip, secret);
  if (store.size >= MAX_RATE_KEYS) {
    for (const [k, times] of store.entries()) {
      const fresh = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) store.delete(k);
      else store.set(k, fresh);
    }
    if (store.size >= MAX_RATE_KEYS) {
      const firstKey = store.keys().next().value;
      if (firstKey) store.delete(firstKey);
    }
  }
  const recent = (store.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    store.set(key, recent);
    return false;
  }
  recent.push(now);
  store.set(key, recent);
  return true;
}

function evaluateSpamSignals({ data, headers, env = process.env, now = Date.now(), rateStore = rateBuckets }) {
  const hp = String(data.company_website || data['bot-field'] || '').trim();
  if (hp) return { ok: false, reason: 'honeypot' };

  const secret = getSigningSecret(env);
  const cookies = parseCookies(headers.cookie);
  const tokenCheck = verifyTimestampToken(cookies.npi_ft, secret, now);

  let elapsedOk = false;
  if (tokenCheck.valid) {
    elapsedOk = tokenCheck.elapsedMs >= MIN_ELAPSED_MS && tokenCheck.elapsedMs <= MAX_CLOCK_DRIFT_MS;
  } else if (data.loadedAt !== undefined && String(data.loadedAt).trim() !== '') {
    const loadedAt = Number(data.loadedAt);
    const elapsed = now - loadedAt;
    elapsedOk = Number.isFinite(loadedAt) && elapsed >= MIN_ELAPSED_MS && elapsed <= MAX_CLOCK_DRIFT_MS;
  }

  if (!elapsedOk) return { ok: false, reason: 'timing' };

  const ip = getClientIp(headers);
  if (!checkAndRecordRateLimit(ip, secret, now, rateStore)) {
    return { ok: false, reason: 'ratelimit' };
  }

  return { ok: true };
}

function getMailConfig(env = process.env) {
  const smtpUser = String(env.SMTP_USER || 'info@nextpatternintel.com').trim();
  const smtpPass = String(env.SMTP_PASS || '');
  const smtpHost = String(env.SMTP_HOST || 'mail.nextpatternintel.com').trim();
  const smtpPort = Number(env.SMTP_PORT || 465);
  const fromEmail = isValidEmail(extractAddress(env.MAIL_FROM || smtpUser))
    ? String(env.MAIL_FROM || `Next Pattern Intel <${smtpUser}>`).trim()
    : `Next Pattern Intel <${smtpUser}>`;

  const notifyRaw = String(env.NOTIFY_EMAILS || smtpUser);
  const notifyEmails = notifyRaw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => isValidEmail(extractAddress(s)));

  const replyToTeam = notifyEmails.length ? notifyEmails.join(', ') : extractAddress(fromEmail);
  const oksanaBookingUrl = String(env.OKSANA_BOOKING_URL || '').trim();
  const valentinBookingUrl = String(env.VALENTIN_BOOKING_URL || '').trim();

  return {
    smtp: { host: smtpHost, port: smtpPort, user: smtpUser, pass: smtpPass, secure: env.SMTP_SECURE !== undefined ? env.SMTP_SECURE === 'true' : smtpPort === 465 },
    fromEmail,
    notifyEmails: notifyEmails.length ? notifyEmails : [smtpUser],
    replyToTeam,
    oksanaBookingUrl,
    valentinBookingUrl
  };
}

function formatBookingLines(oksanaUrl, valentinUrl) {
  const oLine = oksanaUrl
    ? `Book a 15-minute call with Oksana: ${oksanaUrl}`
    : 'Book a 15-minute call with Oksana: [Online booking link coming soon — we will follow up by email]';
  const vLine = valentinUrl
    ? `Book a 15-minute call with Valentin: ${valentinUrl}`
    : 'Book a 15-minute call with Valentin: [Online booking link coming soon — we will follow up by email]';
  return `${oLine}\n${vLine}`;
}

async function deliverMailPair({ config, mailer = sendViaSmtp, teamMessage, visitorMessage }) {
  if (!config.smtp.pass) {
    const err = new Error('Email service not yet configured (SMTP_PASS missing).');
    err.code = 'MAIL_NOT_CONFIGURED';
    throw err;
  }
  await mailer(config.smtp, { from: config.fromEmail, ...teamMessage });
  await mailer(config.smtp, { from: config.fromEmail, ...visitorMessage });
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body: JSON.stringify(payload)
  };
}

function redirectResponse(location) {
  return {
    statusCode: 303,
    headers: { Location: location, 'Cache-Control': 'no-store' },
    body: ''
  };
}

module.exports = {
  MIN_ELAPSED_MS,
  RATE_MAX,
  stripHtml,
  cleanSingleLine,
  cleanMultiLine,
  isValidEmail,
  escapeHtml,
  getSigningSecret,
  signTimestamp,
  verifyTimestampToken,
  parseCookies,
  parseSubmission,
  evaluateSpamSignals,
  checkAndRecordRateLimit,
  getMailConfig,
  formatBookingLines,
  deliverMailPair,
  jsonResponse,
  redirectResponse
};
