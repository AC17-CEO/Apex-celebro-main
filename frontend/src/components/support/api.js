// Small client for the support API (/api/support/*). Sessions live in an HttpOnly cookie.
export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

export async function api(path, { method = 'GET', body } = {}) {
  const attempts = method === 'GET' && path === '/config' ? 3 : 1;
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    let res;
    try {
      res = await fetch(`/api/support${path}`, {
        method,
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json', 'x-apex-support': '1' },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch (_) {
      lastError = new ApiError(0, 'We couldn’t reach the support service. Check your connection and try again.');
      if (i < attempts - 1) { await sleep(200 * (i + 1)); continue; }
      throw lastError;
    }
    let data = null;
    try { data = await res.json(); } catch (_) { /* empty body */ }
    if (res.ok) return data;
    lastError = new ApiError(res.status, data?.error || 'Something went wrong. Please try again.');
    if (res.status >= 500 && i < attempts - 1) { await sleep(200 * (i + 1)); continue; }
    throw lastError;
  }
  throw lastError;
}

export const attachmentUrl = (ticketId, attId) => `/api/support/tickets/${ticketId}/attachments/${attId}`;

export function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(new Error('Could not read that file.'));
    r.readAsDataURL(file);
  });
}
