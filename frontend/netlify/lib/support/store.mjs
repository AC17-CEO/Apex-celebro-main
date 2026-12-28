// Storage for the support portal.
//
// Production: Netlify Blobs (free, built into Netlify, no extra account or credentials:
// a Netlify function gets access to its own site's blob stores automatically).
// Local dev: JSON files on disk (SUPPORT_STORE=file, SUPPORT_STORE_DIR=...).
// Tests: in-memory.
//
// Every store exposes the same small async API:
//   getJSON(key) -> object | null        setJSON(key, value)
//   getBinary(key) -> {data: Buffer, metadata} | null
//   setBinary(key, buffer, metadata)     del(key)
//   listKeys(prefix) -> string[] (sorted)
import fs from 'node:fs/promises';
import path from 'node:path';

export const STORE_NAME = 'apex-support';

export function createMemoryStore() {
  const json = new Map();
  const bin = new Map();
  return {
    kind: 'memory',
    async getJSON(key) { return json.has(key) ? structuredClone(json.get(key)) : null; },
    async setJSON(key, value) { json.set(key, structuredClone(value)); },
    async getBinary(key) { return bin.get(key) || null; },
    async setBinary(key, data, metadata = {}) { bin.set(key, { data: Buffer.from(data), metadata }); },
    async del(key) { json.delete(key); bin.delete(key); },
    async listKeys(prefix = '') {
      return [...new Set([...json.keys(), ...bin.keys()])].filter((k) => k.startsWith(prefix)).sort();
    },
  };
}

// Keys can contain "/" and other characters; encode each key into one safe file name.
const enc = (key) => Buffer.from(key).toString('base64url');
const dec = (name) => Buffer.from(name, 'base64url').toString();

export function createFileStore(dir) {
  const ready = fs.mkdir(dir, { recursive: true });
  const file = (key) => path.join(dir, enc(key));
  return {
    kind: 'file',
    async getJSON(key) {
      await ready;
      try { return JSON.parse(await fs.readFile(`${file(key)}.json`, 'utf8')); } catch { return null; }
    },
    async setJSON(key, value) {
      await ready;
      const tmp = `${file(key)}.${process.pid}.${Date.now()}.tmp`;
      await fs.writeFile(tmp, JSON.stringify(value));
      await fs.rename(tmp, `${file(key)}.json`);
    },
    async getBinary(key) {
      await ready;
      try {
        const data = await fs.readFile(`${file(key)}.bin`);
        const metadata = JSON.parse(await fs.readFile(`${file(key)}.meta`, 'utf8'));
        return { data, metadata };
      } catch { return null; }
    },
    async setBinary(key, data, metadata = {}) {
      await ready;
      await fs.writeFile(`${file(key)}.bin`, data);
      await fs.writeFile(`${file(key)}.meta`, JSON.stringify(metadata));
    },
    async del(key) {
      await ready;
      await Promise.all(['.json', '.bin', '.meta'].map((ext) => fs.rm(`${file(key)}${ext}`, { force: true })));
    },
    async listKeys(prefix = '') {
      await ready;
      const names = await fs.readdir(dir);
      const keys = new Set();
      for (const n of names) {
        const m = n.match(/^(.+)\.(json|bin)$/);
        if (m) keys.add(dec(m[1]));
      }
      return [...keys].filter((k) => k.startsWith(prefix)).sort();
    },
  };
}

// Netlify Blobs site stores are shared by every deploy of a site, previews included, and the
// build-time CONTEXT variable is not available to functions at runtime. So the store is chosen
// per request from the hostname the request came in on:
//   deploy-preview-N--<site>.netlify.app  -> apex-support-deploy-preview
//   <branch>--<site>.netlify.app          -> apex-support-branch-deploy   (except main--)
//   anything else (custom domain, <site>.netlify.app, localhost) -> apex-support (production)
// SUPPORT_STORE_NAME, if set, overrides this (e.g. per deploy context in Netlify).
export function supportStoreName(env = process.env, hostname = '') {
  if (env.SUPPORT_STORE_NAME) return env.SUPPORT_STORE_NAME;
  const host = String(hostname || '').toLowerCase().split(':')[0];
  if (/^deploy-preview-\d+--/.test(host)) return `${STORE_NAME}-deploy-preview`;
  const branch = host.match(/^([a-z0-9-]+)--[a-z0-9-]+\.netlify\.app$/);
  if (branch && branch[1] !== 'main') return `${STORE_NAME}-branch-deploy`;
  return STORE_NAME;
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

async function withRetry(fn, attempts = 3) {
  let last;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (i < attempts - 1) await sleep(50 * (i + 1));
    }
  }
  throw last;
}

async function readJSON(store, key) {
  return withRetry(async () => {
    try {
      return (await store.get(key, { type: 'json' })) ?? null;
    } catch (err) {
      // A missing key is already null. Empty or non-JSON bodies used to throw and
      // take /api/support/config down with HTTP 500.
      try {
        const text = await store.get(key, { type: 'text' });
        if (text == null || text === '') return null;
        return JSON.parse(text);
      } catch (parseErr) {
        if (parseErr instanceof SyntaxError) return null;
        throw err;
      }
    }
  });
}

function wrapNetlifyStore(store) {
  return {
    kind: 'netlify',
    async getJSON(key) { return readJSON(store, key); },
    async setJSON(key, value) { await withRetry(() => store.setJSON(key, value)); },
    async getBinary(key) {
      return withRetry(async () => {
        const r = await store.getWithMetadata(key, { type: 'arrayBuffer' });
        return r ? { data: Buffer.from(r.data), metadata: r.metadata || {} } : null;
      });
    },
    async setBinary(key, data, metadata = {}) { await withRetry(() => store.set(key, data, { metadata })); },
    async del(key) { await withRetry(() => store.delete(key)); },
    async listKeys(prefix = '') {
      return withRetry(async () => {
        const { blobs } = await store.list({ prefix });
        return blobs.map((b) => b.key).sort();
      });
    },
  };
}

export async function createNetlifyStore(options = {}, env = process.env, hostname = '') {
  const { getStore } = await import('@netlify/blobs');
  const store = getStore({ name: supportStoreName(env, hostname), consistency: 'strong', ...options });
  return wrapNetlifyStore(store);
}

async function openNetlifyStore(env, hostname) {
  // Functions already receive Blobs credentials from the runtime. Prefer those.
  // Explicit site ID + token is only a fallback for CLI scripts, because a stale
  // token in site env used to override the automatic credentials and make
  // /api/support/config fail with HTTP 500 whenever a blob was read.
  try {
    const store = await createNetlifyStore({}, env, hostname);
    await store.getJSON('meta/super-admin-exists');
    return store;
  } catch (automaticErr) {
    if (env.NETLIFY_SITE_ID && env.NETLIFY_AUTH_TOKEN) {
      try {
        const store = await createNetlifyStore({
          siteID: env.NETLIFY_SITE_ID,
          token: env.NETLIFY_AUTH_TOKEN,
        }, env, hostname);
        await store.getJSON('meta/super-admin-exists');
        return store;
      } catch (_) {
        throw automaticErr;
      }
    }
    throw automaticErr;
  }
}

const cache = new Map();
// Returns the store for this request's hostname (see supportStoreName).
export async function getSupportStore(env = process.env, hostname = '') {
  const kind = env.SUPPORT_STORE || 'netlify';
  const key = kind === 'netlify' ? `netlify:${supportStoreName(env, hostname)}` : kind;
  if (cache.has(key)) return cache.get(key);
  const pending = (async () => {
    if (kind === 'memory') return createMemoryStore();
    if (kind === 'file') return createFileStore(env.SUPPORT_STORE_DIR || path.resolve('.support-data'));
    return openNetlifyStore(env, hostname);
  })();
  cache.set(key, pending);
  try {
    const store = await pending;
    cache.set(key, store);
    return store;
  } catch (err) {
    cache.delete(key);
    throw err;
  }
}
