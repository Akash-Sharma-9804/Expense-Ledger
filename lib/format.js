export function formatINR(amount) {
  const n = Number(amount) || 0;
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(Math.round(n));
  const formatted = abs.toLocaleString('en-IN');
  return `${sign}₹${formatted}`;
}

export function currentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function shiftMonth(monthKey, delta) {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

// String comparison works because month keys are always "YYYY-MM" — sorts lexically
// the same as chronologically. Used to decide whether to carry-forward salary/fixed
// expenses (only ever forward in time, never rewriting older history).
export function isCurrentOrFutureMonth(monthKey) {
  return monthKey >= currentMonthKey();
}