// ============================================================
// Cloudflare Worker: TG + GCal + Email + Payments + JWT Auth + Cron
// ============================================================

function base64url(input) {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : input;
  let binary = '';
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function base64urlDecode(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  const bin = atob(str);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function signJWT(payload, secret) {
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64url(JSON.stringify(payload));
  const data = `${header}.${body}`;
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return `${data}.${base64url(new Uint8Array(sig))}`;
}
async function verifyJWT(token, secret) {
  try {
    const [h, b, s] = token.split('.');
    if (!h || !b || !s) return null;
    const key = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
    );
    const sigBytes = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const ok = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(`${h}.${b}`));
    if (!ok) return null;
    const payload = JSON.parse(base64urlDecode(b));
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}

async function importPrivateKey(pem) {
  const pemContents = pem.replace(/-----BEGIN PRIVATE KEY-----/, '')
    .replace(/-----END PRIVATE KEY-----/, '').replace(/\s+/g, '');
  const binary = atob(pemContents);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return crypto.subtle.importKey('pkcs8', bytes.buffer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
}
async function getGoogleAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: 'https://www.googleapis.com/auth/calendar',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600, iat: now
  }));
  const unsigned = `${header}.${payload}`;
  const key = await importPrivateKey(serviceAccount.private_key);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned));
  const jwt = `${unsigned}.${base64url(new Uint8Array(sig))}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
  });
  const data = await res.json();
  if (!data.access_token) throw new Error('Google token error: ' + JSON.stringify(data));
  return data.access_token;
}

function pad(n) { return String(n).padStart(2, '0'); }
function buildEvent(booking) {
  const [y, m, d] = booking.dateKey.split('-').map(Number);
  const [hh, mm] = booking.time.split(':').map(Number);
  const start = new Date(Date.UTC(y, m - 1, d, hh, mm));
  const end = new Date(start.getTime() + booking.duration * 60000);
  const fmt = dt => `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth()+1)}-${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}:${pad(dt.getUTCMinutes())}:00`;
  return {
    summary: `${booking.service} — Мария Петрова`,
    description: `Клиент: ${booking.name}\nКонтакт: ${booking.phone}\nУслуга: ${booking.service}\nСтоимость: ${booking.price}\nДлительность: ${booking.duration} мин\nЧасовой пояс: ${booking.tz}`,
    start: { dateTime: fmt(start), timeZone: booking.tz || 'Europe/Moscow' },
    end: { dateTime: fmt(end), timeZone: booking.tz || 'Europe/Moscow' }
  };
}
async function deleteGoogleEvent(env, eventId) {
  if (!eventId) return { ok: true, skipped: true };
  const sa = JSON.parse(env.GOOGLE_SERVICE_ACCOUNT_JSON);
  const token = await getGoogleAccessToken(sa);
  const calId = encodeURIComponent(env.GOOGLE_CALENDAR_ID);
  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${calId}/events/${encodeURIComponent(eventId)}`,
    { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
  );
  if ([200, 204, 404].includes(res.status)) return { ok: true };
  throw new Error('GCal delete error: ' + res.status + ' ' + await res.text());
}

async function sendEmail(env, { to, subject, html, text }) {
  const provider = (env.EMAIL_PROVIDER || 'resend').toLowerCase();
  if (provider === 'sendgrid') {
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.SENDGRID_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: to }] }],
        from: { email: env.EMAIL_FROM || 'no-reply@example.com', name: 'Мария Петрова — психолог' },
        subject,
        content: [{ type: 'text/plain', value: text || '' }, { type: 'text/html', value: html || '' }]
      })
    });
    if (!res.ok) throw new Error('SendGrid error: ' + res.status + ' ' + await res.text());
    return { ok: true, provider: 'sendgrid' };
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.EMAIL_FROM || 'Мария Петрова <no-reply@example.com>',
      to: [to], subject, html: html || `<p>${text || ''}</p>`
    })
  });
  if (!res.ok) throw new Error('Resend error: ' + res.status + ' ' + await res.text());
  return { ok: true, provider: 'resend' };
}

function bookingEmailHTML(b, forAdmin = false, extra = {}) {
  const title = forAdmin ? 'Новая запись на консультацию' : (extra.title || 'Ваша запись подтверждена');
  const intro = forAdmin
    ? `Клиент <strong>${b.name}</strong> записался на консультацию.`
    : (extra.intro || `Здравствуйте, ${b.name}! Ваша запись принята.`);
  return `
    <div style="font-family:Manrope,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#f6f8fc;border-radius:16px">
      <div style="background:#1738d6;color:#fff;padding:18px 22px;border-radius:14px 14px 0 0">
        <h2 style="margin:0;font-size:20px">${title}</h2>
      </div>
      <div style="background:#fff;padding:22px;border-radius:0 0 14px 14px">
        <p style="color:#141923;font-size:15px">${intro}</p>
        <table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:14px">
          <tr><td style="padding:6px 0;color:#5d6677">Услуга</td><td style="padding:6px 0;font-weight:700">${b.service}</td></tr>
          <tr><td style="padding:6px 0;color:#5d6677">Дата</td><td style="padding:6px 0;font-weight:700">${b.dateLabel}</td></tr>
          <tr><td style="padding:6px 0;color:#5d6677">Время</td><td style="padding:6px 0;font-weight:700">${b.time} (${b.tz})</td></tr>
          <tr><td style="padding:6px 0;color:#5d6677">Длительность</td><td style="padding:6px 0;font-weight:700">${b.duration} мин</td></tr>
          <tr><td style="padding:6px 0;color:#5d6677">Стоимость</td><td style="padding:6px 0;font-weight:700">${b.price}</td></tr>
          <tr><td style="padding:6px 0;color:#5d6677">Клиент</td><td style="padding:6px 0;font-weight:700">${b.name}</td></tr>
          <tr><td style="padding:6px 0;color:#5d6677">Контакт</td><td style="padding:6px 0;font-weight:700">${b.phone}</td></tr>
        </table>
        ${extra.note ? `<p style="color:#5d6677;font-size:12.5px">${extra.note}</p>` : ''}
        ${b.paymentUrl && !b.paid ? `<p style="margin:16px 0"><a href="${b.paymentUrl}" style="display:inline-block;background:#d9f542;color:#101622;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:700">Оплатить консультацию</a></p>` : ''}
        <p style="color:#5d6677;font-size:12.5px">Если нужно перенести или отменить встречу — просто ответьте на это письмо.</p>
      </div>
    </div>`;
}

function parseAmount(price) {
  const digits = String(price).replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}
async function createYooKassaPayment(env, booking) {
  const amount = parseAmount(booking.price);
  const auth = btoa(`${env.YOOKASSA_SHOP_ID}:${env.YOOKASSA_SECRET_KEY}`);
  const idempotenceKey = 'yk-' + booking.id + '-' + Date.now();
  const res = await fetch('https://api.yookassa.ru/v3/payments', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Idempotence-Key': idempotenceKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: { value: amount.toFixed(2), currency: 'RUB' },
      capture: true,
      confirmation: {
        type: 'redirect',
        return_url: `${env.PUBLIC_SITE_URL || 'https://example.com'}/success.html?paid=1&booking=${booking.id}`
      },
      description: `${booking.service} — ${booking.dateLabel} ${booking.time}`,
      metadata: { bookingId: booking.id, client: booking.name }
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error('YooKassa error: ' + JSON.stringify(data));
  return { provider: 'yookassa', paymentId: data.id, paymentUrl: data.confirmation?.confirmation_url, status: data.status };
}
async function createStripePayment(env, booking) {
  const amount = Math.round(parseAmount(booking.price) * 100);
  const params = new URLSearchParams({
    mode: 'payment',
    'line_items[0][price_data][currency]': 'rub',
    'line_items[0][price_data][product_data][name]': `${booking.service} — ${booking.dateLabel} ${booking.time}`,
    'line_items[0][price_data][unit_amount]': String(amount),
    'line_items[0][quantity]': '1',
    success_url: `${env.PUBLIC_SITE_URL || 'https://example.com'}/success.html?paid=1&booking=${booking.id}`,
    cancel_url: `${env.PUBLIC_SITE_URL || 'https://example.com'}/success.html?canceled=1&booking=${booking.id}`,
    'metadata[bookingId]': booking.id,
    'metadata[client]': booking.name
  });
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });
  const data = await res.json();
  if (!res.ok) throw new Error('Stripe error: ' + JSON.stringify(data));
  return { provider: 'stripe', paymentId: data.id, paymentUrl: data.url, status: 'pending' };
}
async function createPayment(env, booking) {
  const provider = (env.PAYMENT_PROVIDER || 'yookassa').toLowerCase();
  return provider === 'stripe' ? createStripePayment(env, booking) : createYooKassaPayment(env, booking);
}

async function refundYooKassaPayment(env, paymentId, amountValue) {
  const auth = btoa(`${env.YOOKASSA_SHOP_ID}:${env.YOOKASSA_SECRET_KEY}`);
  const res = await fetch('https://api.yookassa.ru/v3/refunds', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Idempotence-Key': 'refund-' + paymentId + '-' + Date.now(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      payment_id: paymentId,
      amount: { value: Number(amountValue).toFixed(2), currency: 'RUB' }
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error('YooKassa refund error: ' + JSON.stringify(data));
  return { ok: true, provider: 'yookassa', refundId: data.id, status: data.status };
}
async function refundStripePayment(env, paymentIntentId, amountCents) {
  const params = new URLSearchParams();
  if (amountCents) params.set('amount', String(amountCents));
  params.set('payment_intent', paymentIntentId);
  const res = await fetch('https://api.stripe.com/v1/refunds', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });
  const data = await res.json();
  if (!res.ok) throw new Error('Stripe refund error: ' + JSON.stringify(data));
  return { ok: true, provider: 'stripe', refundId: data.id, status: data.status };
}

async function verifyStripeSignature(env, request, rawBody) {
  const sig = request.headers.get('Stripe-Signature');
  if (!sig || !env.STRIPE_WEBHOOK_SECRET) return false;
  const parts = Object.fromEntries(sig.split(',').map(p => p.split('=')));
  if (!parts.t || !parts.v1) return false;
  const signedPayload = `${parts.t}.${rawBody}`;
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(env.STRIPE_WEBHOOK_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signedPayload));
  const expected = [...new Uint8Array(mac)].map(b => b.toString(16).padStart(2, '0')).join('');
  return expected === parts.v1;
}

async function getAdminFromCookie(request, env) {
  const cookie = request.headers.get('Cookie') || '';
  const m = cookie.match(/admin_token=([^;]+)/);
  if (!m) return null;
  return verifyJWT(decodeURIComponent(m[1]), env.JWT_SECRET);
}
function jsonResp(obj, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      ...extraHeaders
    }
  });
}

async function kvGetAll(env) { return (await env.BOOKINGS.get('all', 'json')) || []; }
async function kvSaveAll(env, list) { await env.BOOKINGS.put('all', JSON.stringify(list)); }

async function sendReminders(env) {
  const list = await kvGetAll(env);
  const tomorrow = new Date(Date.now() + 24 * 3600 * 1000);
  const targetKey = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth()+1)}-${pad(tomorrow.getDate())}`;
  let sent = 0;
  for (const b of list) {
    if (b.dateKey !== targetKey || b.reminderSent) continue;
    if (b.email) {
      try {
        await sendEmail(env, {
          to: b.email,
          subject: `Напоминание: консультация ${b.dateLabel} в ${b.time}`,
          html: bookingEmailHTML(b, false, {
            title: 'Напоминание о консультации',
            intro: `Здравствуйте, ${b.name}! Напоминаем, что завтра у вас консультация.`,
            note: `Ждём вас ${b.dateLabel} в ${b.time} (${b.tz}).`
          }),
          text: `Напоминание: консультация ${b.dateLabel} в ${b.time}.`
        });
      } catch (e) { console.warn('Reminder email failed', e); }
    }
    if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
      try {
        await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: env.TELEGRAM_CHAT_ID,
            text: `🔔 Напоминание: завтра ${b.dateLabel} в ${b.time} (${b.tz}) — ${b.service}, клиент ${b.name} (${b.phone})`,
            parse_mode: 'Markdown'
          })
        });
      } catch (e) { console.warn('Reminder telegram failed', e); }
    }
    b.reminderSent = true;
    sent++;
  }
  await kvSaveAll(env, list);
  return { ok: true, sent };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Webhook-Secret, Stripe-Signature',
      'Access-Control-Allow-Credentials': 'true'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const json = (obj, status = 200, extra = {}) => jsonResp(obj, status, { ...cors, ...extra });

    try {
      if (url.pathname === '/auth/login' && request.method === 'POST') {
        const { user, pass } = await request.json();
        if (user !== env.ADMIN_USER || pass !== env.ADMIN_PASS) {
          return json({ ok: false, error: 'Invalid credentials' }, 401);
        }
        const token = await signJWT(
          { sub: user, role: 'admin', exp: Math.floor(Date.now()/1000) + 8*3600 },
          env.JWT_SECRET
        );
        return json({ ok: true, token }, 200, {
          'Set-Cookie': `admin_token=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`
        });
      }
      if (url.pathname === '/auth/me' && request.method === 'GET') {
        const payload = await getAdminFromCookie(request, env);
        if (!payload) return json({ ok: false }, 401);
        return json({ ok: true, user: payload.sub });
      }
      if (url.pathname === '/auth/logout' && request.method === 'POST') {
        return json({ ok: true }, 200, {
          'Set-Cookie': 'admin_token=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'
        });
      }

      const adminPaths = ['/bookings', '/payment/refund'];
      if (adminPaths.includes(url.pathname) && request.method !== 'POST' || url.pathname === '/payment/refund') {
        const payload = await getAdminFromCookie(request, env);
        if (!payload) return json({ ok: false, error: 'Unauthorized' }, 401);
      }

      if (url.pathname === '/telegram' && request.method === 'POST') {
        const b = await request.json();
        const text = [
          '📅 *Новая запись на консультацию*',
          `👤 ${b.name}`, `📞 ${b.phone}`, `🧠 ${b.service}`,
          `🗓 ${b.dateLabel} в ${b.time} (${b.tz})`,
          `⏱ ${b.duration} мин · ${b.price}`
        ].join('\n');
        const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, parse_mode: 'Markdown' })
        });
        return json(await res.json());
      }

      if (url.pathname === '/calendar/add' && request.method === 'POST') {
        const booking = await request.json();
        const sa = JSON.parse(env.GOOGLE_SERVICE_ACCOUNT_JSON);
        const token = await getGoogleAccessToken(sa);
        const event = buildEvent(booking);
        const calId = encodeURIComponent(env.GOOGLE_CALENDAR_ID);
        const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calId}/events`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(event)
        });
        const data = await res.json();
        if (!res.ok) throw new Error('GCal add error: ' + JSON.stringify(data));
        return json({ ok: true, eventId: data.id, htmlLink: data.htmlLink });
      }

      if (url.pathname === '/calendar/delete' && request.method === 'DELETE') {
        const { eventId } = await request.json();
        return json(await deleteGoogleEvent(env, eventId));
      }

      if (url.pathname === '/email/test' && request.method === 'POST') {
        const body = await request.json().catch(() => ({}));
        const result = await sendEmail(env, {
          to: body.to || env.EMAIL_TO,
          subject: 'Тест email от сайта психолога',
          html: '<p>Это тестовое письмо. Если вы его видите — email-интеграция работает.</p>',
          text: 'Это тестовое письмо.'
        });
        return json(result);
      }

      if (url.pathname === '/notify' && request.method === 'POST') {
        const b = await request.json();
        const results = { email: null, telegram: null };
        if (env.EMAIL_PROVIDER || env.RESEND_API_KEY || env.SENDGRID_API_KEY) {
          try {
            if (b.email) results.email = await sendEmail(env, {
              to: b.email,
              subject: `Запись подтверждена: ${b.service} — ${b.dateLabel} ${b.time}`,
              html: bookingEmailHTML(b, false),
              text: `Ваша запись подтверждена: ${b.service}, ${b.dateLabel} в ${b.time} (${b.tz}).`
            });
            if (env.EMAIL_TO) await sendEmail(env, {
              to: env.EMAIL_TO,
              subject: `Новая запись: ${b.name} — ${b.dateLabel} ${b.time}`,
              html: bookingEmailHTML(b, true),
              text: `Новая запись: ${b.name}, ${b.phone}, ${b.service}, ${b.dateLabel} ${b.time}.`
            });
          } catch (e) { results.emailError = e.message; }
        }
        if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
          try {
            const text = [
              '📅 *Новая запись*',
              `👤 ${b.name}`, `📞 ${b.phone}`, `🧠 ${b.service}`,
              `🗓 ${b.dateLabel} в ${b.time} (${b.tz})`,
              `⏱ ${b.duration} мин · ${b.price}`
            ].join('\n');
            const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, parse_mode: 'Markdown' })
            });
            results.telegram = await res.json();
          } catch (e) { results.telegramError = e.message; }
        }
        return json({ ok: true, results });
      }

      if (url.pathname === '/payment/create' && request.method === 'POST') {
        const booking = await request.json();
        const payment = await createPayment(env, booking);
        const list = await kvGetAll(env);
        const idx = list.findIndex(x => x.id === booking.id);
        if (idx >= 0) {
          list[idx].paymentId = payment.paymentId;
          list[idx].paymentUrl = payment.paymentUrl;
          list[idx].paymentProvider = payment.provider;
          list[idx].paid = false;
          await kvSaveAll(env, list);
        }
        return json({ ok: true, ...payment });
      }

      if (url.pathname === '/payment/webhook' && request.method === 'POST') {
        const raw = await request.text();
        const contentType = request.headers.get('Content-Type') || '';
        let payload;
        try { payload = JSON.parse(raw); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

        if (contentType.includes('stripe') || request.headers.get('Stripe-Signature')) {
          const ok = await verifyStripeSignature(env, request, raw);
          if (!ok) return json({ ok: false, error: 'invalid stripe signature' }, 400);
        } else if (env.YOOKASSA_WEBHOOK_SECRET) {
          const sig = request.headers.get('X-Webhook-Secret');
          if (sig !== env.YOOKASSA_WEBHOOK_SECRET) {
            return json({ ok: false, error: 'invalid webhook secret' }, 400);
          }
        }

        let bookingId = null, paid = false, refund = false;
        if (payload.object && payload.object.metadata) {
          bookingId = payload.object.metadata.bookingId;
          paid = payload.event === 'payment.succeeded' || payload.object.status === 'succeeded';
          refund = payload.event === 'refund.succeeded';
        }
        if (payload.type && payload.data?.object) {
          bookingId = payload.data.object.metadata?.bookingId;
          paid = payload.type === 'checkout.session.completed';
          refund = payload.type === 'charge.refunded';
        }

        if (bookingId) {
          const list = await kvGetAll(env);
          const idx = list.findIndex(x => x.id === bookingId);
          if (idx >= 0) {
            if (refund) { list[idx].paid = false; list[idx].paymentStatus = 'refunded'; }
            else { list[idx].paid = paid; list[idx].paymentStatus = paid ? 'paid' : 'pending'; }
            await kvSaveAll(env, list);
            if (paid && list[idx].email) {
              try {
                await sendEmail(env, {
                  to: list[idx].email,
                  subject: 'Оплата получена — запись подтверждена',
                  html: bookingEmailHTML(list[idx], false, {
                    title: 'Оплата получена',
                    intro: 'Спасибо! Оплата получена, ваша запись подтверждена.'
                  }),
                  text: 'Оплата получена. Ждём вас на консультации.'
                });
              } catch (e) {}
            }
          }
        }
        return json({ ok: true });
      }

      if (url.pathname === '/payment/refund' && request.method === 'POST') {
        const payload = await getAdminFromCookie(request, env);
        if (!payload) return json({ ok: false, error: 'Unauthorized' }, 401);

        const { bookingId, amount } = await request.json();
        const list = await kvGetAll(env);
        const idx = list.findIndex(x => x.id === bookingId);
        if (idx < 0) return json({ ok: false, error: 'booking not found' }, 404);
        const b = list[idx];
        if (!b.paymentId) return json({ ok: false, error: 'no paymentId' }, 400);

        let result;
        if ((b.paymentProvider || env.PAYMENT_PROVIDER) === 'stripe') {
          result = await refundStripePayment(env, b.paymentId, amount ? Math.round(amount * 100) : null);
        } else {
          result = await refundYooKassaPayment(env, b.paymentId, amount || parseAmount(b.price));
        }
        b.paid = false;
        b.paymentStatus = 'refunded';
        b.refundId = result.refundId;
        b.refundAmount = amount || parseAmount(b.price);
        await kvSaveAll(env, list);
        return json(result);
      }

      if (url.pathname === '/bookings') {
        if (request.method === 'GET') {
          const payload = await getAdminFromCookie(request, env);
          if (!payload) return json({ ok: false, error: 'Unauthorized' }, 401);
          return json(await kvGetAll(env));
        }
        if (request.method === 'POST') {
          const booking = await request.json();
          const list = await kvGetAll(env);
          list.push(booking);
          await kvSaveAll(env, list);
          return json({ ok: true, count: list.length });
        }
        if (request.method === 'DELETE') {
          const payload = await getAdminFromCookie(request, env);
          if (!payload) return json({ ok: false, error: 'Unauthorized' }, 401);
          const { id } = await request.json();
          let list = await kvGetAll(env);
          const removed = list.find(b => b.id === id);
          list = list.filter(b => b.id !== id);
          await kvSaveAll(env, list);
          if (removed?.gcalEventId) {
            try { await deleteGoogleEvent(env, removed.gcalEventId); } catch (e) { console.warn(e); }
          }
          return json({ ok: true, count: list.length });
        }
      }

      if (url.pathname.startsWith('/booking/') && request.method === 'GET') {
        const id = url.pathname.split('/')[2];
        const list = await kvGetAll(env);
        const b = list.find(x => x.id === id);
        if (!b) return json({ ok: false, error: 'not found' }, 404);
        return json({
          ok: true,
          id: b.id,
          service: b.service,
          dateLabel: b.dateLabel,
          time: b.time,
          tz: b.tz,
          duration: b.duration,
          price: b.price,
          paid: !!b.paid,
          paymentStatus: b.paymentStatus || 'pending'
        });
      }

      if (url.pathname === '/cron/reminders' && request.method === 'POST') {
        const secret = request.headers.get('X-Cron-Secret');
        if (env.CRON_SECRET && secret !== env.CRON_SECRET) {
          return json({ ok: false, error: 'invalid cron secret' }, 403);
        }
        return json(await sendReminders(env));
      }

      if (url.pathname === '/calendar' && request.method === 'GET') {
        const res = await fetch(env.GOOGLE_ICS_URL);
        const text = await res.text();
        return new Response(text, { headers: { 'Content-Type': 'text/calendar; charset=utf-8', ...cors } });
      }

      return json({ ok: false, error: 'Not found' }, 404);
    } catch (e) {
      console.error(e);
      return json({ ok: false, error: e.message }, 500);
    }
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(sendReminders(env));
  }
};
