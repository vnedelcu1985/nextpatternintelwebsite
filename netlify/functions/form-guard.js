'use strict';

const { getSigningSecret, signTimestamp } = require('./lib/form-utils');

exports.handler = async function handler(event) {
  const secret = getSigningSecret(process.env);
  const token = signTimestamp(Date.now(), secret);
  const proto = String((event.headers && (event.headers['x-forwarded-proto'] || event.headers['X-Forwarded-Proto'])) || '').toLowerCase();
  const isLocal = String((event.headers && event.headers.host) || '').startsWith('localhost') || String((event.headers && event.headers.host) || '').startsWith('127.0.0.1');
  const secureAttr = !isLocal && (proto === 'https' || proto === '') ? '; Secure' : '';

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'text/css; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Set-Cookie': `npi_ft=${encodeURIComponent(token)}; Path=/; Max-Age=86400; HttpOnly; SameSite=Lax${secureAttr}`
    },
    body: '/* npi form guard ready */'
  };
};
