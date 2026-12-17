const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': origin,
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'access-control-max-age': '86400',
      vary: 'Origin',
    },
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

function makeWelcomeContent(site) {
  const safeSite = escapeHtml(site);
  return {
    html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#171717"><h1>Welcome to rex.ai</h1><p>Thanks for your interest in rex.ai. We’re excited to have you with us.</p><p>Find more here:</p><ul><li><a href="${safeSite}/">rex.ai home</a></li><li><a href="${safeSite}/story">Our story</a></li><li><a href="${safeSite}/pricing">Plans and pricing</a></li><li><a href="${safeSite}/launch">Launch countdown</a></li></ul><p>We’ll share more as launch approaches.</p><p>- The rex.ai team</p></div>`,
    text: `Welcome to rex.ai!\n\nThanks for your interest. Find more here:\n${site}/\nOur story: ${site}/story\nPlans and pricing: ${site}/pricing\nLaunch countdown: ${site}/launch\n\n- The rex.ai team`,
  };
}

function base64(bytes) {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 1) {
    binary += String.fromCharCode(bytes[offset]);
  }
  return btoa(binary);
}

function base64Url(bytes) {
  return base64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64MimePart(value) {
  return base64(new TextEncoder().encode(value)).match(/.{1,76}/g)?.join('\r\n') || '';
}

async function sendWithGmail(env, recipient, site) {
  if (!env.GOOGLE_OAUTH_CLIENT_ID || !env.GOOGLE_OAUTH_CLIENT_SECRET ||
      !env.GOOGLE_OAUTH_REFRESH_TOKEN || !env.GMAIL_FROM_EMAIL) {
    return false;
  }

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env.GOOGLE_OAUTH_CLIENT_ID,
      client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET,
      refresh_token: env.GOOGLE_OAUTH_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });
  if (!tokenResponse.ok) return false;

  const token = await tokenResponse.json();
  if (typeof token.access_token !== 'string') return false;

  const { html, text } = makeWelcomeContent(site);
  const boundary = `rexai-${crypto.randomUUID()}`;
  const mime = [
    `From: rex.ai <${env.GMAIL_FROM_EMAIL}>`,
    `To: ${recipient}`,
    `Reply-To: ${env.GMAIL_FROM_EMAIL}`,
    'Subject: Welcome to rex.ai',
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    base64MimePart(text),
    `--${boundary}`,
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    base64MimePart(html),
    `--${boundary}--`,
    '',
  ].join('\r\n');

  const messageResponse = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token.access_token}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({ raw: base64Url(new TextEncoder().encode(mime)) }),
  });
  return messageResponse.ok;
}

async function sendWithResend(env, recipient, site) {
  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) return false;
  const { html, text } = makeWelcomeContent(site);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.RESEND_FROM_EMAIL,
      ...(env.RESEND_REPLY_TO ? { reply_to: env.RESEND_REPLY_TO } : {}),
      to: [recipient],
      subject: 'Welcome to rex.ai',
      html,
      text,
    }),
  });
  return response.ok;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (!origin || origin !== env.ALLOWED_ORIGIN) {
      return new Response('Forbidden', { status: 403 });
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'access-control-allow-origin': origin,
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '86400',
          vary: 'Origin',
        },
      });
    }
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, origin);
    if (!request.headers.get('content-type')?.includes('application/json')) {
      return json({ error: 'Expected JSON.' }, 415, origin);
    }

    let payload;
    try {
      const body = await request.text();
      if (new TextEncoder().encode(body).length > 4096) {
        return json({ error: 'Request too large.' }, 413, origin);
      }
      payload = JSON.parse(body);
    } catch {
      return json({ error: 'Invalid request.' }, 400, origin);
    }
    if (!payload || typeof payload !== 'object') {
      return json({ error: 'Invalid request.' }, 400, origin);
    }

    // Quietly accept honeypot submissions without sending mail.
    if (typeof payload.website === 'string' && payload.website.trim()) {
      return json({ ok: true }, 200, origin);
    }

    const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
    if (email.length > 254 || !emailPattern.test(email)) {
      return json({ error: 'Enter a valid email address.' }, 400, origin);
    }
    const rateLimit = await env.WELCOME_RATE_LIMITER.limit({ key: email });
    if (!rateLimit.success) {
      return json({ error: 'Please wait a minute before requesting another email.' }, 429, origin);
    }
    const provider = (env.EMAIL_PROVIDER || 'resend').toLowerCase();
    if (!env.PUBLIC_SITE_URL || !['gmail', 'resend'].includes(provider)) {
      return json({ error: 'Email greetings are not configured yet.' }, 503, origin);
    }
    if (provider === 'gmail' && (!env.GMAIL_FROM_EMAIL || !env.GOOGLE_OAUTH_CLIENT_ID ||
        !env.GOOGLE_OAUTH_CLIENT_SECRET || !env.GOOGLE_OAUTH_REFRESH_TOKEN)) {
      return json({ error: 'Email greetings are not configured yet.' }, 503, origin);
    }
    if (provider === 'resend' && (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL)) {
      return json({ error: 'Email greetings are not configured yet.' }, 503, origin);
    }

    const site = env.PUBLIC_SITE_URL.replace(/\/$/, '');
    let sent = false;
    try {
      sent = provider === 'gmail'
        ? await sendWithGmail(env, email, site)
        : await sendWithResend(env, email, site);
    } catch {
      sent = false;
    }

    if (!sent) {
      return json({ error: 'We could not send your welcome email. Please try again later.' }, 502, origin);
    }
    return json({ ok: true }, 200, origin);
  },
};
