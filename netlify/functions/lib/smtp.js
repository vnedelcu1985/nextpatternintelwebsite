'use strict';

const tls = require('node:tls');
const net = require('node:net');
const crypto = require('node:crypto');

function hasControlChars(str) {
  return /[\r\n\0]/.test(String(str || ''));
}

function encodeHeaderUtf8(str) {
  const s = String(str || '').replace(/[\r\n\0]+/g, ' ').trim();
  if (/^[\x20-\x7E]*$/.test(s)) return s;
  return '=?UTF-8?B?' + Buffer.from(s, 'utf8').toString('base64') + '?=';
}

function extractAddress(addr) {
  const s = String(addr || '').trim();
  const m = s.match(/<([^<>]+)>/);
  return (m ? m[1] : s).trim();
}

function buildMimeMessage({ from, to, replyTo, subject, text, date = new Date() }) {
  const cleanFrom = String(from || '').trim();
  const toList = (Array.isArray(to) ? to : [to]).map((x) => String(x || '').trim()).filter(Boolean);
  const cleanReply = replyTo ? String(replyTo).trim() : '';
  const cleanSubject = String(subject || '').trim();

  if (hasControlChars(cleanFrom) || toList.some(hasControlChars) || hasControlChars(cleanReply) || hasControlChars(cleanSubject)) {
    throw new Error('Invalid control characters in email header');
  }
  if (!cleanFrom || toList.length === 0) {
    throw new Error('Missing From or To email address');
  }

  const fromAddr = extractAddress(cleanFrom);
  const domain = (fromAddr.split('@')[1] || 'nextpatternintel.com').replace(/[^a-zA-Z0-9.-]/g, '') || 'nextpatternintel.com';
  const msgId = `<${crypto.randomUUID()}@${domain}>`;
  const b64Body = Buffer.from(String(text || '').replace(/\r?\n/g, '\r\n'), 'utf8').toString('base64').replace(/.{1,76}/g, '$&\r\n').trimEnd();

  const headers = [
    `Date: ${date.toUTCString()}`,
    `From: ${cleanFrom}`,
    `To: ${toList.join(', ')}`,
    ...(cleanReply ? [`Reply-To: ${cleanReply}`] : []),
    `Subject: ${encodeHeaderUtf8(cleanSubject)}`,
    `Message-ID: ${msgId}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64'
  ];

  return headers.join('\r\n') + '\r\n\r\n' + b64Body + '\r\n.\r\n';
}

function createSmtpReader(socket) {
  let buffer = '';
  const waiters = [];

  function onData(chunk) {
    buffer += chunk.toString('utf8');
    drain();
  }

  function drain() {
    while (waiters.length > 0) {
      const lines = [];
      let pos = 0;
      let complete = false;
      while (true) {
        const nl = buffer.indexOf('\n', pos);
        if (nl < 0) break;
        const line = buffer.slice(pos, nl).replace(/\r$/, '');
        pos = nl + 1;
        lines.push(line);
        if (/^\d{3} /.test(line)) {
          buffer = buffer.slice(pos);
          complete = true;
          break;
        }
      }
      if (!complete) break;
      const w = waiters.shift();
      w.resolve({
        code: parseInt(lines[lines.length - 1].slice(0, 3), 10),
        text: lines.join('\n')
      });
    }
  }

  function onError(err) {
    while (waiters.length > 0) waiters.shift().reject(err);
  }

  function onClose() {
    while (waiters.length > 0) waiters.shift().reject(new Error('SMTP connection closed unexpectedly'));
  }

  socket.on('data', onData);
  socket.on('error', onError);
  socket.on('close', onClose);

  return function readReply() {
    return new Promise((resolve, reject) => {
      waiters.push({ resolve, reject });
      drain();
    });
  };
}

async function sendViaSmtp(config, message) {
  const host = String(config.host || 'mail.nextpatternintel.com').trim();
  const port = Number(config.port || 465);
  const user = String(config.user || '').trim();
  const pass = String(config.pass || '');
  const secure = config.secure !== undefined ? !!config.secure : port === 465;
  const timeoutMs = Number(config.timeoutMs || 10000);

  if (!user || !pass) {
    throw new Error('SMTP credentials not configured');
  }

  const fromAddr = extractAddress(message.from);
  const rcptAddrs = (Array.isArray(message.to) ? message.to : [message.to])
    .map(extractAddress)
    .filter(Boolean);

  if (hasControlChars(fromAddr) || rcptAddrs.some(hasControlChars) || rcptAddrs.length === 0) {
    throw new Error('Invalid envelope address');
  }

  const payload = buildMimeMessage(message);

  let socket = await new Promise((resolve, reject) => {
    const opts = { host, port, servername: host };
    if (config.ca) opts.ca = config.ca;
    if (config.rejectUnauthorized !== undefined) opts.rejectUnauthorized = !!config.rejectUnauthorized;
    const sock = secure ? tls.connect(opts, () => resolve(sock)) : net.connect({ host, port }, () => resolve(sock));
    sock.setTimeout(timeoutMs, () => sock.destroy(new Error('SMTP connection timed out')));
    sock.once('error', reject);
  });

  try {
    let readReply = createSmtpReader(socket);
    const sendCmd = async (cmd, expectedCodes) => {
      socket.write(cmd + '\r\n');
      const res = await readReply();
      if (!expectedCodes.includes(res.code)) {
        throw new Error(`SMTP error on command (${res.code}): ${res.text}`);
      }
      return res;
    };

    const greeting = await readReply();
    if (greeting.code !== 220) throw new Error(`SMTP greeting rejected (${greeting.code})`);

    const ehloHost = (fromAddr.split('@')[1] || 'nextpatternintel.com').replace(/[^a-zA-Z0-9.-]/g, '') || 'nextpatternintel.com';
    await sendCmd(`EHLO ${ehloHost}`, [250]);

    if (!secure) {
      await sendCmd('STARTTLS', [220]);
      socket = await new Promise((resolve, reject) => {
        const opts = { socket, servername: host };
        if (config.ca) opts.ca = config.ca;
        if (config.rejectUnauthorized !== undefined) opts.rejectUnauthorized = !!config.rejectUnauthorized;
        const tsock = tls.connect(opts, () => resolve(tsock));
        tsock.setTimeout(timeoutMs, () => tsock.destroy(new Error('SMTP TLS handshake timed out')));
        tsock.once('error', reject);
      });
      readReply = createSmtpReader(socket);
      await sendCmd(`EHLO ${ehloHost}`, [250]);
    }

    await sendCmd('AUTH LOGIN', [334]);
    await sendCmd(Buffer.from(user, 'utf8').toString('base64'), [334]);
    await sendCmd(Buffer.from(pass, 'utf8').toString('base64'), [235]);

    await sendCmd(`MAIL FROM:<${fromAddr}>`, [250]);
    for (const rcpt of rcptAddrs) {
      await sendCmd(`RCPT TO:<${rcpt}>`, [250, 251]);
    }
    await sendCmd('DATA', [354]);

    socket.write(payload);
    const dataRes = await readReply();
    if (dataRes.code !== 250) {
      throw new Error(`SMTP DATA rejected (${dataRes.code}): ${dataRes.text}`);
    }

    try { await sendCmd('QUIT', [221]); } catch (_) {}
  } finally {
    try { socket.end(); } catch (_) {}
  }
}

module.exports = {
  buildMimeMessage,
  encodeHeaderUtf8,
  extractAddress,
  hasControlChars,
  sendViaSmtp
};
