import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../src/calculate.js';

test('fixed rate loan', () => {
  const result = calculate(1000000, 8.5, 60);
  assert.equal(Math.round(result.monthly), 20517);
  assert.equal(Math.round(result.interest), 230992);
});

test('interest-free loan', () => {
  assert.deepEqual(calculate(120000, 0, 12), {
    amount: 120000, monthly: 10000, total: 120000, interest: 0
  });
});
