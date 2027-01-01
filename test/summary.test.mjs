import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizePlan } from '../src/summary.mjs';

test('returns zero counts for an empty plan', () => {
  assert.deepEqual(summarizePlan([]), { create: 0, reviewRemoval: 0 });
});

test('counts a mixed plan, including repeated actions', () => {
  const plan = [
    { action: 'create', id: 'a' },
    { action: 'review-removal', id: 'b' },
    { action: 'create', id: 'c' },
    { action: 'review-removal', id: 'd' },
    { action: 'create', id: 'e' },
  ];
  const snapshot = JSON.stringify(plan);
  assert.deepEqual(summarizePlan(plan), { create: 3, reviewRemoval: 2 });
  assert.equal(JSON.stringify(plan), snapshot);
});

test('rejects unknown action names and non-array input', () => {
  assert.throws(() => summarizePlan([{ action: 'delete', id: 'a' }]), /unknown action: delete/);
  assert.throws(() => summarizePlan([null]), TypeError);
  assert.throws(() => summarizePlan('create'), TypeError);
});
