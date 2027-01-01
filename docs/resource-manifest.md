# Resource manifest example

snarCloud compares a *desired* list of resources with an *observed* (actual) list and proposes actions. Both lists are arrays of records with a string `id`. This example uses fictional names and no credentials or real infrastructure.

## Desired state

```json
[
  { "id": "web-1", "size": "small" },
  { "id": "db-1", "size": "medium" }
]
```

## Observed state

```json
[
  { "id": "web-1", "size": "small" },
  { "id": "old-cache", "size": "small" }
]
```

## Plan

Run from the repository root:

```sh
node --input-type=module -e "
import { planResources } from './src/core.mjs';
const desired = [{ id: 'web-1', size: 'small' }, { id: 'db-1', size: 'medium' }];
const actual = [{ id: 'web-1', size: 'small' }, { id: 'old-cache', size: 'small' }];
console.log(planResources(desired, actual));
"
```

Output:

```text
[
  { action: 'create', id: 'db-1' },
  { action: 'review-removal', id: 'old-cache' }
]
```

- `web-1` is in both lists, so it produces no action. Only IDs are compared, so a different `size` would not produce an action either.
- `db-1` is desired but not observed, so the planner proposes `create`.
- `old-cache` is observed but not desired. The planner proposes `review-removal`: a person should review it before anything is deleted. The planner never removes resources on its own; it only returns the list of actions.

IDs must be non-empty strings and must be unique within each list, otherwise `planResources` throws a `TypeError`. Creates are listed first, then removal reviews, each in input order.
