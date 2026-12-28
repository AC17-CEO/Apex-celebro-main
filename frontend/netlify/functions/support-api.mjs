// Support portal API (tickets, staff, super admin dashboard, visitor counting).
// Reached at /api/support/* through the rewrite in public/_redirects and netlify.toml.
//
// Env vars (Netlify > Site configuration > Environment variables):
//   SUPPORT_SESSION_SECRET  required, 32+ random characters; signs sign-in sessions
//   SUPPORT_SETUP_TOKEN     only while creating the first super admin at /support/setup
//   SUPPORT_NOTIFY_FROM, SUPPORT_NOTIFY_TO, SUPPORT_SITE_URL  optional email alerts (uses RESEND_API_KEY)
import { getSupportStore } from '../lib/support/store.mjs';
import { createHandler } from '../lib/support/router.mjs';

const handlers = new Map();
const pending = new Map();

// The hostname can come from the URL or, behind Netlify's proxy, the forwarded-host header.
function requestHostname(req) {
  const fwd = req.headers.get('x-forwarded-host');
  if (fwd) return fwd.split(',')[0].trim();
  try { return new URL(req.url).hostname; } catch { return ''; }
}

async function handlerFor(host) {
  if (handlers.has(host)) return handlers.get(host);
  if (!pending.has(host)) {
    pending.set(host, (async () => {
      const store = await getSupportStore(process.env, host);
      const handler = createHandler({ store, env: process.env });
      handlers.set(host, handler);
      return handler;
    })().finally(() => pending.delete(host)));
  }
  return pending.get(host);
}

export default async (req, context) => {
  try {
    const handle = await handlerFor(requestHostname(req));
    return handle(req, context);
  } catch (err) {
    console.error('support api startup error:', err?.message || err);
    return new Response(JSON.stringify({ error: 'Something went wrong. Please try again.' }), {
      status: 500,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
};
