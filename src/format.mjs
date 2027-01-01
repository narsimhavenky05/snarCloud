/**
 * Format planner actions as plain text for local review: one line per action,
 * in the original order. IDs are quoted with JSON string escaping, so a newline
 * inside an ID cannot create an extra line.
 *
 * formatPlan([{ action: 'create', id: 'web' }, { action: 'review-removal', id: 'old\nvm' }])
 * // 'create "web"\nreview-removal "old\\nvm"'
 *
 * formatPlan([])
 * // 'No actions.'
 *
 * Throws a TypeError for a non-array plan or an unknown action name.
 */
export function formatPlan(actions) {
  if (!Array.isArray(actions)) throw new TypeError('actions must be an array');
  if (actions.length === 0) return 'No actions.';
  return actions.map(item => {
    const action = item && item.action;
    if (action !== 'create' && action !== 'review-removal') throw new TypeError(`unknown action: ${String(action)}`);
    return `${action} ${JSON.stringify(String(item.id))}`;
  }).join('\n');
}
