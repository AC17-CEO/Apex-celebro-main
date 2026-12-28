// Shared savings-calculator sums and wording. Keep in lockstep with
// frontend/netlify/lib/calculator/math.mjs (the server copy).

export const TASKS = [
  ['t1', 'Answering enquiries and booking'],
  ['t2', 'Job paperwork and invoices'],
  ['t3', 'Reminders and follow-ups'],
  ['t4', 'Chasing unpaid invoices'],
  ['t5', 'Asking for reviews'],
  ['t6', 'Anything else done by hand'],
];

// Figures from the Brightwarm Heating example plan. job = (2 installs x £3,000 + 8 repairs x £180) / 10.
export const EX = {
  t1: 12, t2: 10, t3: 8, t4: 5, t5: 3, t6: 0,
  rate: 18, share: 79, late: 25, job: 744, lost: 20, win: 50,
  rep: 25, repv: 95, margin: 100, owed: 25000, chase: 60,
};

export const NUM = Object.keys(EX);
export const PCT = ['share', 'lost', 'win', 'chase'];
export const PLANS = [
  { n: 'Simple Automation', build: 8000, ret: 3500 },
  { n: 'Multi-System Solution', build: 15000, ret: 7000 },
];

export const CONSENT_QUESTION = 'Would you also like emails from Apex Cerebro about our automation services? You can unsubscribe at any time.';
export const YES_BUTTON = 'Yes, send my results and emails';
export const NO_BUTTON = 'Just send my results';

export const exampleValues = () => Object.fromEntries(NUM.map((i) => [i, String(EX[i])]));

export const clearedOwnValues = (from = EX) => Object.fromEntries(
  NUM.map((i) => [i, PCT.includes(i) ? String(from[i] ?? EX[i]) : '']),
);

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

export function planPayback(plan, last, index) {
  const v = index ? last.total : last.one;
  const net = v - plan.ret;
  const m = Math.ceil(plan.build / net - 0.05);
  let pay;
  if (!last.total) pay = 'Add your numbers to see how this compares.';
  else if (net > 0) pay = `Pays back the build in about ${m} month${m === 1 ? '' : 's'} once live${last.full ? ', counting sales at full price' : ''}.`;
  else pay = 'On these numbers the retainer costs more than the value, so this plan wouldn’t pay for itself.';
  return { v, net, m, pay, first: plan.build + plan.ret, later: plan.ret };
}

export function basisText(values) {
  return isFullPrice(values.margin)
    ? 'Counts sales at full price, before your costs.'
    : `Counts the profit you keep, at a ${parseField('margin', values.margin)}% margin.`;
}

export function teaseResults(hours) {
  const h = Number(hours) || 0;
  const f = h * EX.share / 100;
  return { hours: h, freed: f, money: r10(f * EX.rate * 52 / 12) };
}

export function copyResultsText(values) {
  const L = calcFromValues(values);
  return `Savings estimate from Apex Cerebro

Value you could be missing: ${gbp(L.total)} a month (${gbp(L.total * 12)} a year)
${basisText(values)}
Time you could get back: ${hrs(L.h)} a week (${hrs(L.h * 52)} a year)

Customers won back: ${gbp(L.won)} a month
Repeat business: ${gbp(L.rep)} a month
Admin time saved: ${gbp(L.time)} a month${L.cash ? `
Overdue invoices paid sooner, once: ${gbp(L.cash)}` : ''}

Estimates based on the numbers entered, not a quote or a guarantee.
Book your consultation at Apex Cerebro: https://apexcerebro.co.uk/contact`;
}

export function hasOwnFigures(mode, values) {
  if (mode !== 'own') return false;
  const L = calcFromValues(values);
  return L.total > 0 || L.h > 0 || L.cash > 0;
}
