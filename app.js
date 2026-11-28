const fields = ['onHand', 'onOrder', 'reorderPoint', 'target'];
const labels = { onHand: 'In stock', onOrder: 'On order', reorderPoint: 'Reorder point', target: 'Target stock' };

export function calculateReorder(raw) {
  const values = {};
  const invalid = [];
  for (const name of fields) {
    const text = String(raw[name] ?? '').trim();
    const value = Number(text);
    if (text === '' || !Number.isSafeInteger(value) || value < 0) invalid.push(name);
    else values[name] = value;
  }
  if (invalid.length) return { valid: false, invalid, message: `Enter a whole, nonnegative quantity for ${invalid.map(name => labels[name].toLowerCase()).join(', ')}.` };
  if (values.target < values.reorderPoint) return { valid: false, invalid: ['target'], message: 'Target stock must be at least the reorder point.' };
  const total = values.onHand + values.onOrder;
  if (!Number.isSafeInteger(total)) return { valid: false, invalid: ['onHand', 'onOrder'], message: 'The combined quantity is too large for an exact calculation. Use smaller quantities.' };
  const quantity = total <= values.reorderPoint ? Math.max(0, values.target - total) : 0;
  return { valid: true, quantity, total, target: values.target, reorderPoint: values.reorderPoint };
}

if (typeof document !== 'undefined') {
  const form = document.getElementById('reorder-form');
  const result = document.getElementById('result');
  const label = document.getElementById('result-label');
  const output = document.getElementById('reorder-quantity');
  const explanation = document.getElementById('calculation-explanation');
  const format = value => value.toLocaleString('en-US');
  const update = () => {
    const state = calculateReorder(Object.fromEntries(fields.map(name => [name, form.elements.namedItem(name).value])));
    for (const name of fields) form.elements.namedItem(name).setAttribute('aria-invalid', String(!state.valid && state.invalid.includes(name)));
    result.classList.toggle('is-invalid', !state.valid);
    if (!state.valid) {
      label.textContent = 'Check the quantities';
      output.textContent = '';
      explanation.textContent = state.message;
      return;
    }
    label.textContent = state.quantity > 0 ? 'Suggested reorder' : 'No order needed';
    output.textContent = format(state.quantity);
    document.getElementById('result-unit').textContent = state.quantity === 1 ? 'unit' : 'units';
    explanation.textContent = state.quantity > 0
      ? `${format(state.total)} units in stock or on order. Order ${format(state.quantity)} to reach a target of ${format(state.target)}.`
      : state.total > state.reorderPoint
        ? `${format(state.total)} units in stock or on order, above your reorder point of ${format(state.reorderPoint)}.`
        : `${format(state.total)} units in stock or on order. Your target of ${format(state.target)} is already met.`;
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => setTimeout(update, 0));
  update();
}
