// Savings calculator email API. Reached at /api/calculator/* via netlify.toml and public/_redirects.
//
// Env vars (Netlify > Site configuration > Environment variables):
//   RESEND_API_KEY            required to send mail (already used by meeting-prep and support)
//   CALCULATOR_FROM           sender, e.g. Apex Cerebro <hello@apexcerebro.co.uk>
//                             falls back to MEETING_PREP_FROM or SUPPORT_NOTIFY_FROM
//   CALCULATOR_HASH_SECRET    optional; falls back to SUPPORT_SESSION_SECRET
//   CALCULATOR_NOTIFY_TO      optional; default ceo@apexcerebro.co.uk
//   SUPPORT_SITE_URL          optional; used in the unsubscribe link
import { createCalculatorHandler } from '../lib/calculator/handler.mjs';

const handlers = new Map();

function requestHostname(req) {
  const fwd = req.headers.get('x-forwarded-host');
  if (fwd) return fwd.split(',')[0].trim();
  try { return new URL(req.url).hostname; } catch { return ''; }
}

export default async (req, context) => {
  try {
    const host = requestHostname(req);
    if (!handlers.has(host)) handlers.set(host, createCalculatorHandler({ env: process.env }));
    return handlers.get(host)(req, context);
  } catch (err) {
    console.error('calculator api startup error:', err?.message || err);
    return new Response(JSON.stringify({ ok: false, error: 'That didn’t send. Please try again.' }), {
      status: 500,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
};
