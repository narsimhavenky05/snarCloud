import assert from 'node:assert/strict';
import { planResources } from '../src/core.mjs';

const desired = [{ id: 'database' }, { id: 'web' }];
const initialObserved = [{ id: 'database' }, { id: 'legacy-worker' }];

const firstPlan = planResources(desired, initialObserved);
assert.deepEqual(firstPlan, [
  { action: 'create', id: 'web' },
  { action: 'review-removal', id: 'legacy-worker' },
]);

// A provider observation after the create action includes the new resource.
const observedAfterCreate = [...initialObserved, { id: 'web' }];
const secondPlan = planResources(desired, observedAfterCreate);
assert.deepEqual(secondPlan, [{ action: 'review-removal', id: 'legacy-worker' }]);

console.log('first plan:', JSON.stringify(firstPlan));
console.log('second plan:', JSON.stringify(secondPlan));
