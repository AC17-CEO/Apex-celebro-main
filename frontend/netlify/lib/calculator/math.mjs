// Server copy of the savings-calculator sums. Keep in lockstep with
// frontend/src/components/apex/calculatorMath.js.

export const TASKS = [
  ['t1', 'Answering enquiries and booking'],
  ['t2', 'Job paperwork and invoices'],
  ['t3', 'Reminders and follow-ups'],
  ['t4', 'Chasing unpaid invoices'],
  ['t5', 'Asking for reviews'],
  ['t6', 'Anything else done by hand'],
];

export const EX = {
  t1: 12, t2: 10, t3: 8, t4: 5, t5: 3, t6: 0,
  rate: 18, share: 79, late: 25, job: 744, lost: 20, win: 50,
  rep: 25, repv: 95, margin: 100, owed: 25000, chase: 60,
};

export const NUM = Object.keys(EX);
export const PCT = ['share', 'lost', 'win', 'chase'];

export const CONSENT_QUESTION = 'Would you also like emails from Apex Cerebro about our automation services? You can unsubscribe at any time.';
export const YES_BUTTON = 'Yes, send my results and emails';
export const NO_BUTTON = 'Just send my results';

export function parseField(id, raw) {
  const n = parseFloat(raw);
  const v = Number.isFinite(n) ? n : 0;
  const cap = PCT.includes(id) || id === 'margin' ? 100 : 1e7;
  return Math.min(Math.max(v, 0), cap);
}

export function isFullPrice(marginRaw) {
  return String(marginRaw ?? '').trim() === '' || parseField('margin', marginRaw) === 100;
}

export const r10 = (n) => Math.round(n / 10) * 10;
export const gbp = (n) => (n < 0 ? '-£' : '£') + Math.abs(Math.round(n)).toLocaleString('en-GB');
export const hr = (n) => (n > 0 && n < 10 ? Math.round(n * 10) / 10 : Math.round(n)).toLocaleString('en-GB');
export const hrs = (n) => hr(n) + (hr(n) === '1' ? ' hour' : ' hours');

export function calcFromValues(values) {
  const val = (i) => parseField(i, values[i]);
  const s = val('share') / 100;
  const cost = (h) => h * s * val('rate') * 52 / 12;
  const H = TASKS.reduce((a, [i]) => a + val(i), 0);
  const jobs = val('late') * val('lost') / 100 * val('win') / 100 * 4;
  const mg = isFullPrice(values.margin) ? 1 : val('margin') / 100;
  const won = r10(jobs * val('job') * mg);
  const rep = r10(val('rep') * val('repv') * mg);
  const time = r10(cost(H));
  const areas = [
    ['enquiries', won + cost(val('t1'))],
    ['reminders and repeat bookings', rep + cost(val('t3'))],
    ['paperwork and invoices', cost(val('t2'))],
    ['chasing invoices', cost(val('t4'))],
    ['review requests', cost(val('t5'))],
    ['your other admin', cost(val('t6'))],
  ].sort((a, b) => b[1] - a[1]);
  return {
    won, rep, time, total: won + rep + time, h: H * s,
    cash: r10(val('owed') * val('chase') / 100),
    area: areas[0][0], one: r10(areas[0][1]),
    full: isFullPrice(values.margin),
    margin: val('margin'),
  };
}

export function basisText(values) {
  return isFullPrice(values.margin)
    ? 'Counts sales at full price, before your costs.'
    : `Counts the profit you keep, at a ${parseField('margin', values.margin)}% margin.`;
}

export function sanitizeNumbers(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const keys = Object.keys(input);
  if (keys.some((k) => !NUM.includes(k))) return null;
  const out = {};
  for (const id of NUM) {
    if (!(id in input)) return null;
    const raw = input[id];
    if (raw === '' || raw == null) {
      out[id] = '';
      continue;
    }
    if (typeof raw !== 'number' && typeof raw !== 'string') return null;
    if (typeof raw === 'string' && raw.trim() === '') {
      out[id] = '';
      continue;
    }
    const n = typeof raw === 'number' ? raw : Number(raw);
    if (!Number.isFinite(n)) return null;
    out[id] = String(raw).trim();
  }
  return out;
}

export function resultsEmailText(values, { consent, unsubscribeUrl } = {}) {
  const L = calcFromValues(values);
  const lines = [
    'Here are the results you asked for.',
    '',
    `Value you could be missing: ${gbp(L.total)} a month (${gbp(L.total * 12)} a year)`,
    '',
    basisText(values),
    '',
    `Time you could get back: ${hrs(L.h)} a week (${hrs(L.h * 52)} a year)`,
    '',
    `Customers won back: ${gbp(L.won)} a month`,
    '',
    `Repeat business: ${gbp(L.rep)} a month`,
    '',
    `Admin time saved: ${gbp(L.time)} a month`,
  ];
  if (L.cash) {
    lines.push('', `Overdue invoices paid sooner, once: ${gbp(L.cash)}`);
  }
  lines.push(
    '',
    'These are estimates based on the numbers you entered, not a quote or a guarantee.',
    '',
    'You can change your numbers at any time: https://apexcerebro.co.uk/calculator',
  );
  if (consent) {
    lines.push(
      '',
      'Want to know what to automate first? Book your consultation at Apex Cerebro: https://apexcerebro.co.uk/contact',
    );
    if (unsubscribeUrl) {
      lines.push('', `To stop emails from Apex Cerebro, use this link: ${unsubscribeUrl}`);
    }
  }
  lines.push(
    '',
    'Apex Cerebro Ltd, 71–75 Shelton Street, London WC2H 9JQ. Company no. 17145571.',
  );
  return lines.join('\n');
}

export function isaacNoticeText(email, values) {
  const L = calcFromValues(values);
  return [
    'Someone asked to hear more after using the savings calculator.',
    '',
    `Email: ${email}`,
    `Value you could be missing: ${gbp(L.total)} a month (${gbp(L.total * 12)} a year)`,
    basisText(values),
    `Time you could get back: ${hrs(L.h)} a week (${hrs(L.h * 52)} a year)`,
    `Customers won back: ${gbp(L.won)} a month`,
    `Repeat business: ${gbp(L.rep)} a month`,
    `Admin time saved: ${gbp(L.time)} a month`,
    L.cash ? `Overdue invoices paid sooner, once: ${gbp(L.cash)}` : null,
    '',
    'They pressed “Yes, send my results and emails”.',
  ].filter((line) => line !== null).join('\n');
}
