'use client';

import { formatINR } from '@/lib/format';

function EntryRow({ title, sub, amount, tone, onDelete }) {
  return (
    <li className="group flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate font-body text-sm font-medium text-ink">{title}</p>
        <p className="font-body text-xs text-slate-muted">{sub}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span
          className={`font-mono text-sm font-medium tabular-nums ${
            tone === 'rust' ? 'text-rust' : 'text-ledger-green'
          }`}
        >
          {tone === 'rust' ? '−' : '−'} {formatINR(amount)}
        </span>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${title}`}
          className="grid h-6 w-6 shrink-0 place-items-center rounded-sm2 text-ink/30 opacity-0 transition hover:bg-rust/10 hover:text-rust group-hover:opacity-100 focus-visible:opacity-100"
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </li>
  );
}

function Group({ title, count, children }) {
  if (count === 0) return null;
  return (
    <div>
      <div className="flex items-center gap-2 pt-4 pb-1 first:pt-0">
        <h4 className="font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-muted">
          {title}
        </h4>
        <span className="font-mono text-[11px] text-ink/30">{count}</span>
      </div>
      <ul className="divide-y divide-ink/8">{children}</ul>
    </div>
  );
}

export default function LedgerList({ expenses, investments, onDeleteExpense, onDeleteInvestment }) {
  const fixed = expenses.filter((e) => e.type === 'fixed');
  const variable = expenses.filter((e) => e.type === 'variable');
  const total = expenses.length + investments.length;

  return (
    <section
      aria-label="This month's entries"
      className="flex h-full flex-col rounded-sm2 border border-ink/15 bg-paper-card p-5 shadow-card sm:p-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-ink">This month's entries</h3>
        <span className="font-mono text-xs text-slate-muted">{total} total</span>
      </div>

      {total === 0 ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-sm2 border border-dashed border-ink/20 px-6 py-10 text-center">
          <p className="font-display text-base text-ink/70">Nothing logged yet</p>
          <p className="mt-1 font-body text-sm text-slate-muted">
            Add your first fixed expense, variable spend or investment using the form.
          </p>
        </div>
      ) : (
        <div className="mt-2 max-h-[420px] overflow-y-auto pr-1">
          <Group title="Fixed expenses" count={fixed.length}>
            {fixed.map((e) => (
              <EntryRow
                key={e._id}
                title={e.title}
                sub={e.category}
                amount={e.amount}
                tone="rust"
                onDelete={() => onDeleteExpense(e._id)}
              />
            ))}
          </Group>

          <Group title="Variable expenses" count={variable.length}>
            {variable.map((e) => (
              <EntryRow
                key={e._id}
                title={e.title}
                sub={e.category}
                amount={e.amount}
                tone="rust"
                onDelete={() => onDeleteExpense(e._id)}
              />
            ))}
          </Group>

          <Group title="Investments" count={investments.length}>
            {investments.map((i) => (
              <EntryRow
                key={i._id}
                title={i.title}
                sub={i.type}
                amount={i.amount}
                tone="green"
                onDelete={() => onDeleteInvestment(i._id)}
              />
            ))}
          </Group>
        </div>
      )}
    </section>
  );
}
