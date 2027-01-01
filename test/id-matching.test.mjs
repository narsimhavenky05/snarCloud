import test from 'node:test';
import assert from 'node:assert/strict';
import { planResources } from '../src/core.mjs';

test('treats IDs that differ only by case as different resources', () => {
  assert.deepEqual(planResources([{ id: 'VM' }], [{ id: 'vm' }]), [
    { action: 'create', id: 'VM' },
    { action: 'review-removal', id: 'vm' },
  ]);
});

test('treats composed and decomposed accented IDs as different resources', () => {
  const composed = '\u00e9'; // é as one code point
  const decomposed = 'e\u0301'; // e + combining acute accent
  assert.notEqual(composed, decomposed);
  const plan = planResources([{ id: composed }], [{ id: decomposed }]);
  assert.deepEqual(plan, [
    { action: 'create', id: composed },
    { action: 'review-removal', id: decomposed },
  ]);
  assert.equal(plan[0].id, composed);
  assert.equal(plan[1].id, decomposed);
});

test('matches identical strings on both sides, including Unicode', () => {
  assert.deepEqual(planResources([{ id: 'VM' }, { id: 'e\u0301' }], [{ id: 'VM' }, { id: 'e\u0301' }]), []);
});
