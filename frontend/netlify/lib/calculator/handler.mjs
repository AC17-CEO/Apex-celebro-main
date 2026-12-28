// Public calculator email + unsubscribe, and helpers used by the super-admin list.
import crypto from 'node:crypto';
import {
  CONSENT_QUESTION, YES_BUTTON, NO_BUTTON, sanitizeNumbers, calcFromValues, resultsEmailText, isaacNoticeText,
} from './math.mjs';
import {
  getCalculatorStore, hashValue, signToken, readToken, hitRateLimit, recordSend,
  isOptedOut, saveLead, optOutEmail, listLeads, leadsToCsv,
} from './store.mjs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED = new Set(['email', 'consent', 'numbers', 'website']);

const json = (status, body, headers = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
});

function hashSecret(env) {
  return env.CALCULATOR_HASH_SECRET || env.SUPPORT_SESSION_SECRET || '';
}

function fromAddress(env) {
  return env.CALCULATOR_FROM || env.MEETING_PREP_FROM || env.SUPPORT_NOTIFY_FROM || '';
}

function siteUrl(env) {
  return (env.SUPPORT_SITE_URL || env.URL || 'https://apexcerebro.co.uk').replace(/\/$/, '');
}

async function sendResend(env, { to, subject, text }) {
  const from = fromAddress(env);
  if (!env.RESEND_API_KEY || !from) {
    return { ok: false, reason: 'email not configured' };
  }
  try {
    const { Resend } = await import('resend');
    const resend = new Resend(env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from,
      to: Array.isArray(to) ? to : [to],
      subject,
      text,
    });
    if (error) return { ok: false, reason: String(error.message || error.name || 'resend error').slice(0, 160) };
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: String(err?.message || 'error').slice(0, 160) };
  }
}

function routePath(url) {
  let p = url.pathname;
  for (const pre of ['/api/calculator', '/.netlify/functions/calculator-api']) {
    if (p === pre || p.startsWith(`${pre}/`)) { p = p.slice(pre.length); break; }
  }
  return (p.replace(/\/+$/, '') || '/').split('/').filter(Boolean);
}

export function createCalculatorHandler({ store, env = process.env, now = () => Date.now() } = {}) {
  return async function handle(req, context = {}) {
    const url = new URL(req.url);
    const parts = routePath(url);
    const method = req.method.toUpperCase();
    const secret = hashSecret(env);
    const ip = context.ip || req.headers.get('x-nf-client-connection-ip') || '';

    try {
      if (method === 'GET' && parts[0] === 'unsubscribe') {
        if (!secret) {
          return new Response('Unsubscribe is not available yet.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
        }
        const email = readToken(secret, url.searchParams.get('token') || '');
        if (!email) {
          return new Response('That unsubscribe link is not valid.', { status: 400, headers: { 'content-type': 'text/plain; charset=utf-8' } });
        }
        const db = store || await getCalculatorStore(env);
        await optOutEmail(db, { email, emailHash: hashValue(secret, email), now: now() });
        return new Response('You have been unsubscribed. Apex Cerebro will not send you marketing emails.', {
          status: 200,
          headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
        });
      }

      if (method === 'POST' && (parts[0] === 'email' || parts.length === 0)) {
        const origin = req.headers.get('origin');
        if (origin) {
          const allowed = [url.origin, req.headers.get('x-forwarded-host') && `https://${req.headers.get('x-forwarded-host')}`].filter(Boolean);
          if (!allowed.includes(origin) && origin !== 'https://apexcerebro.co.uk' && origin !== 'https://www.apexcerebro.co.uk') {
            return json(403, { ok: false, error: 'Cross-site request blocked.' });
          }
        }

        let body;
        try { body = await req.json(); } catch { return json(400, { ok: false, error: 'Invalid JSON.' }); }
        if (!body || typeof body !== 'object' || Array.isArray(body)) return json(400, { ok: false, error: 'Invalid request.' });
        if (Object.keys(body).some((k) => !ALLOWED.has(k))) return json(400, { ok: false, error: 'Invalid request.' });

        if (String(body.website || '').trim()) return json(200, { ok: true });

        const email = String(body.email || '').trim();
        if (!EMAIL_RE.test(email) || email.length > 200) {
          return json(400, { ok: false, error: 'Enter an email address like name@business.co.uk' });
        }
        if (typeof body.consent !== 'boolean') return json(400, { ok: false, error: 'Invalid request.' });
        const numbers = sanitizeNumbers(body.numbers);
        if (!numbers) return json(400, { ok: false, error: 'Those figures could not be read.' });

        if (!secret) return json(503, { ok: false, error: 'That didn’t send. Please try again.' });

        const db = store || await getCalculatorStore(env);
        const emailHash = hashValue(secret, email);
        const ipHash = hashValue(secret, ip || 'unknown');
        const limited = await hitRateLimit(db, { emailHash, ipHash, now: now() });
        if (limited) return json(429, { ok: false, error: 'That didn’t send. Please try again.' });

        const results = calcFromValues(numbers);
        const consent = body.consent === true;
        const optedOut = consent ? await isOptedOut(db, emailHash) : false;
        const token = consent ? signToken(secret, email) : '';
        const unsubscribeUrl = consent ? `${siteUrl(env)}/api/calculator/unsubscribe?token=${encodeURIComponent(token)}` : '';
        const text = resultsEmailText(numbers, { consent: consent && !optedOut, unsubscribeUrl: consent && !optedOut ? unsubscribeUrl : '' });

        const sent = await sendResend(env, {
          to: email,
          subject: 'Your savings estimate from Apex Cerebro',
          text,
        });
        if (!sent.ok) return json(503, { ok: false, error: 'That didn’t send. Please try again.' });

        await recordSend(db, { emailHash, ipHash, now: now() });

        if (consent && !optedOut) {
          const lead = {
            id: crypto.randomUUID(),
            email,
            numbers,
            calculatedResults: results,
            timestamp: new Date(now()).toISOString(),
            questionText: CONSENT_QUESTION,
            buttonText: YES_BUTTON,
            optedOut: false,
          };
          await saveLead(db, lead);
          await sendResend(env, {
            to: env.CALCULATOR_NOTIFY_TO || 'ceo@apexcerebro.co.uk',
            subject: 'Savings calculator: someone asked to hear more',
            text: isaacNoticeText(email, numbers),
          });
        }

        return json(200, { ok: true, button: consent ? YES_BUTTON : NO_BUTTON });
      }

      return json(404, { ok: false, error: 'Not found.' });
    } catch (err) {
      console.error('calculator api error:', err?.message || err);
      return json(500, { ok: false, error: 'That didn’t send. Please try again.' });
    }
  };
}

export async function adminListLeads(store, now = Date.now()) {
  return listLeads(store, now);
}

export async function adminLeadsCsv(store, now = Date.now()) {
  return leadsToCsv(await listLeads(store, now));
}
