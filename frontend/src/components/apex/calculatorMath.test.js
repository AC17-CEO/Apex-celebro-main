import {
  EX, exampleValues, calcFromValues, planPayback, PLANS, teaseResults, gbp, hrs,
} from './calculatorMath';

const example = () => calcFromValues(exampleValues());

test('example company matches the specified totals', () => {
  const L = example();
  expect(gbp(L.total)).toBe('£12,160');
  expect(gbp(L.total * 12)).toBe('£145,920');
  expect(hrs(L.h)).toBe('30 hours');
  expect(planPayback(PLANS[0], L, 0).pay).toMatch(/About 2 months|about 2 months/);
  expect(planPayback(PLANS[1], L, 1).pay).toMatch(/about 3 months/);
  expect(planPayback(PLANS[0], L, 0).first).toBe(11500);
  expect(planPayback(PLANS[1], L, 1).first).toBe(22000);
  expect(planPayback(PLANS[0], L, 0).later).toBe(3500);
  expect(planPayback(PLANS[1], L, 1).later).toBe(7000);
});

test('profit margin 60 and 40 change money and payback', () => {
  const v60 = { ...exampleValues(), margin: '60' };
  const a = calcFromValues(v60);
  expect(gbp(a.total)).toBe('£8,230');
  expect(gbp(a.total * 12)).toBe('£98,760');
  expect(hrs(a.h)).toBe('30 hours');
  expect(planPayback(PLANS[0], a, 0).m).toBe(5);
  expect(planPayback(PLANS[1], a, 1).m).toBe(13);

  const v40 = { ...exampleValues(), margin: '40' };
  const b = calcFromValues(v40);
  expect(gbp(b.total)).toBe('£6,270');
  expect(gbp(b.total * 12)).toBe('£75,240');
  expect(planPayback(PLANS[0], b, 0).m).toBe(37);
  expect(planPayback(PLANS[1], b, 1).pay).toMatch(/wouldn’t pay for itself/);
});

test('changing answering enquiries from 12 to 20', () => {
  const L = calcFromValues({ ...exampleValues(), t1: '20' });
  expect(gbp(L.total)).toBe('£12,650');
  expect(gbp(L.total * 12)).toBe('£151,800');
  expect(hrs(L.h)).toBe('36 hours');
});

test('cleared own numbers are zero', () => {
  const empty = Object.fromEntries(Object.keys(EX).map((k) => [k, ['share', 'lost', 'win', 'chase'].includes(k) ? String(EX[k]) : '']));
  const L = calcFromValues(empty);
  expect(L.total).toBe(0);
  expect(gbp(L.total)).toBe('£0');
  expect(hrs(L.h)).toBe('0 hours');
});

test('home teaser slider figures', () => {
  const a = teaseResults(15);
  expect(hrs(a.freed)).toBe('12 hours');
  expect(gbp(a.money)).toBe('£920');
  const b = teaseResults(20);
  expect(hrs(b.freed)).toBe('16 hours');
  expect(gbp(b.money)).toBe('£1,230');
  const carried = calcFromValues({
    t1: '', t2: '', t3: '', t4: '', t5: '', t6: '20',
    rate: '18', share: '79', late: '', job: '', lost: '20', win: '50',
    rep: '', repv: '', margin: '', owed: '', chase: '60',
  });
  expect(gbp(carried.total)).toBe('£1,230');
});
