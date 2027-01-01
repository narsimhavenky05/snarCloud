import test from 'node:test';
import assert from 'node:assert/strict';
import { formatPlan } from '../src/format.mjs';

test('formats an empty plan with a fixed message', () => {
  assert.equal(formatPlan([]), 'No actions.');
});

test('formats mixed actions one per line in order', () => {
  const plan = [
    { action: 'create', id: 'web' },
    { action: 'review-removal', id: 'old' },
    { action: 'create', id: 'db' },
  ];
  assert.equal(formatPlan(plan), 'create "web"\nreview-removal "old"\ncreate "db"');
});

test('escapes quotes and newlines so an ID cannot add lines', () => {
  const out = formatPlan([
    { action: 'create', id: 'say "hi"' },
    { action: 'review-removal', id: 'a\nreview-removal "b"' },
  ]);
  assert.equal(out.split('\n').length, 2);
  assert.equal(out, 'create "say \\"hi\\""\nreview-removal "a\\nreview-removal \\"b\\""');
});

test('rejects unknown actions and non-array input without mutating', () => {
  assert.throws(() => formatPlan([{ action: 'delete', id: 'a' }]), /unknown action: delete/);
  assert.throws(() => formatPlan(null), TypeError);
  const plan = Object.freeze([Object.freeze({ action: 'create', id: 'a' })]);
  assert.equal(formatPlan(plan), 'create "a"');
});
