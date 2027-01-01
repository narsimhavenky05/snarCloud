/**
 * Count the actions in a plan returned by `planResources`.
 *
 * summarizePlan([])
 * // { create: 0, reviewRemoval: 0 }
 * summarizePlan([{ action: 'create', id: 'a' }, { action: 'review-removal', id: 'b' }, { action: 'create', id: 'c' }])
 * // { create: 2, reviewRemoval: 1 }
 *
 * Throws a TypeError for a non-array plan or an unknown action name.
 * The input is never modified.
 */
export function summarizePlan(actions) {
  if (!Array.isArray(actions)) throw new TypeError('actions must be an array');
  const summary = { create: 0, reviewRemoval: 0 };
  for (const item of actions) {
    const action = item && item.action;
    if (action === 'create') summary.create += 1;
    else if (action === 'review-removal') summary.reviewRemoval += 1;
    else throw new TypeError(`unknown action: ${String(action)}`);
  }
  return summary;
}
