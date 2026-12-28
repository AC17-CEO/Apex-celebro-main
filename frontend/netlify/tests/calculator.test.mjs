import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMemoryStore } from '../lib/support/store.mjs';
import { createCalculatorHandler } from '../lib/calculator/handler.mjs';
import { calcFromValues } from '../lib/calculator/math.mjs';
import { createHandler } from '../lib/support/router.mjs';

const SECRET = 'x'.repeat(40);

function exampleNumbers() {
  return {
    t1: '12', t2: '10', t3: '8', t4: '5', t5: '3', t6: '0',
    rate: '18', share: '79', late: '25', job: '744', lost: '20', win: '50',
    rep: '25', repv: '95', margin: '100', owed: '25000', chase: '60',
  };
}

test('server math matches the example totals', () => {
  const L = calcFromValues(exampleNumbers());
  assert.equal(L.total, 12160);
  assert.equal(Math.round(L.h), 30);
});

test('invalid email is rejected and nothing is stored', async () => {
  const store = createMemoryStore();
  const handle = createCalculatorHandler({ store, env: { SUPPORT_SESSION_SECRET: SECRET } });
  const res = await handle(new Request('https://apex.test/api/calculator/email', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://apex.test' },
    body: JSON.stringify({ email: 'bad', consent: false, numbers: exampleNumbers(), website: '' }),
  }), { ip: '203.0.113.9' });
  assert.equal(res.status, 400);
  const keys = await store.listKeys('calculator/');
  assert.equal(keys.length, 0);
});

test('calculator lead list is closed without super admin sign-in', async () => {
  const store = createMemoryStore();
  const handle = createHandler({ store, env: { SUPPORT_SESSION_SECRET: SECRET } });
  const res = await handle(new Request('https://apex.test/api/support/admin/calculator-leads', {
    method: 'GET',
    headers: { 'x-apex-support': '1' },
  }), { ip: '203.0.113.9' });
  assert.equal(res.status, 401);
});
