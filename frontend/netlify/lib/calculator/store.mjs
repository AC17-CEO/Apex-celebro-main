// Calculator leads, hashed rate-limit keys and the do-not-contact list.
// Uses the same Netlify Blobs / file / memory stores as the support portal.
import crypto from 'node:crypto';
import { getSupportStore } from '../support/store.mjs';

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const YEAR_KEEP = 365 * DAY;

export function hashValue(secret, value) {
  return crypto.createHmac('sha256', secret).update(String(value).trim().toLowerCase()).digest('hex');
}

export function signToken(secret, email) {
  const payload = Buffer.from(JSON.stringify({ e: String(email).trim().toLowerCase(), p: 'calc-unsub' })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function readToken(secret, token) {
  if (!token || typeof token !== 'string' || !secret) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(expected);
  const b = Buffer.from(sig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (data.p !== 'calc-unsub' || !data.e) return null;
    return data.e;
  } catch {
    return null;
  }
}

export async function getCalculatorStore(env = process.env, hostname = '') {
  return getSupportStore(env, hostname);
}

export async function pruneRate(store, key, windowMs, now) {
  const row = (await store.getJSON(key)) || { stamps: [] };
  const stamps = (row.stamps || []).filter((t) => now - t < windowMs);
  return { stamps };
}

export async function hitRateLimit(store, { emailHash, ipHash, now }) {
  const emailKey = `calculator/rate/email/${emailHash}`;
  const ipKey = `calculator/rate/ip/${ipHash}`;
  const email = await pruneRate(store, emailKey, DAY, now);
  const ip = await pruneRate(store, ipKey, HOUR, now);
  if (email.stamps.length >= 3) return 'email';
  if (ip.stamps.length >= 10) return 'ip';
  return null;
}

export async function recordSend(store, { emailHash, ipHash, now }) {
  const emailKey = `calculator/rate/email/${emailHash}`;
  const ipKey = `calculator/rate/ip/${ipHash}`;
  const email = await pruneRate(store, emailKey, DAY, now);
  const ip = await pruneRate(store, ipKey, HOUR, now);
  email.stamps.push(now);
  ip.stamps.push(now);
  await store.setJSON(emailKey, email);
  await store.setJSON(ipKey, ip);
  const count = (await store.getJSON('calculator/count')) || { sent: 0 };
  count.sent = (count.sent || 0) + 1;
  await store.setJSON('calculator/count', count);
}

export async function isOptedOut(store, emailHash) {
  return !!(await store.getJSON(`calculator/dnc/${emailHash}`));
}

export async function saveLead(store, lead) {
  await store.setJSON(`calculator/lead/${lead.id}`, lead);
}

export async function listLeads(store, now = Date.now()) {
  const keys = await store.listKeys('calculator/lead/');
  const leads = [];
  for (const key of keys) {
    const lead = await store.getJSON(key);
    if (!lead) continue;
    if (lead.timestamp && now - Date.parse(lead.timestamp) > YEAR_KEEP && !lead.optedOut) {
      await store.del(key);
      continue;
    }
    leads.push(lead);
  }
  return leads.sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));
}

export async function optOutEmail(store, { email, emailHash, now }) {
  await store.setJSON(`calculator/dnc/${emailHash}`, { email, optedOutAt: new Date(now).toISOString() });
  const keys = await store.listKeys('calculator/lead/');
  for (const key of keys) {
    const lead = await store.getJSON(key);
    if (!lead || String(lead.email).toLowerCase() !== email) continue;
    lead.optedOut = true;
    lead.optedOutAt = new Date(now).toISOString();
    lead.numbers = null;
    lead.calculatedResults = null;
    await store.setJSON(key, lead);
  }
}

export function leadsToCsv(leads) {
  const header = ['email', 'monthly', 'yearly', 'hours_week', 'timestamp', 'question', 'button', 'opted_out'];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = leads.map((lead) => [
    lead.email,
    lead.calculatedResults?.total ?? '',
    lead.calculatedResults ? lead.calculatedResults.total * 12 : '',
    lead.calculatedResults?.h ?? '',
    lead.timestamp,
    lead.questionText,
    lead.buttonText,
    lead.optedOut ? 'yes' : 'no',
  ].map(esc).join(','));
  return [header.join(','), ...rows].join('\n');
}
