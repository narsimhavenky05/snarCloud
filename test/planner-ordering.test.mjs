import test from 'node:test';
import assert from 'node:assert/strict';
import { planResources } from '../src/core.mjs';

test('orders creates before removal reviews and leaves frozen inputs untouched', () => {
  const desired = Object.freeze([{ id: 'z' }, { id: 'shared' }, { id: 'a' }].map(r => Object.freeze(r)));
  const actual = Object.freeze([{ id: 'b' }, { id: 'shared' }, { id: 'y' }].map(r => Object.freeze(r)));
  const desiredSnapshot = JSON.stringify(desired);
  const actualSnapshot = JSON.stringify(actual);

  const expected = [
    { action: 'create', id: 'z' },
    { action: 'create', id: 'a' },
    { action: 'review-removal', id: 'b' },
    { action: 'review-removal', id: 'y' },
  ];

  const first = planResources(desired, actual);
  const second = planResources(desired, actual);

  assert.deepEqual(first, expected);
  assert.deepEqual(second, first);
  assert.equal(JSON.stringify(desired), desiredSnapshot);
  assert.equal(JSON.stringify(actual), actualSnapshot);
});
