'use client';

import { useState } from 'react';
import { formatINR } from '@/lib/format';

const EXPENSE_CATEGORIES = [
  'Rent/EMI',
  'Utilities',
  'Groceries',
  'Transport',
  'Subscriptions',
  'Health',
  'Dining',
  'Shopping',
  'Other',
];

function ExpenseRow({ expense, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(expense.title);
  const [category, setCategory] = useState(expense.category);
  const [amount, setAmount] = useState(String(expense.amount));
  const [saving, setSaving] = useState(false);

  function startEdit() {
    setTitle(expense.title);
    setCategory(expense.category);
    setAmount(String(expense.amount));
    setEditing(true);
  }

  async function save() {
    const numAmount = Number(amount);
    if (!title.trim() || !numAmount || numAmount <= 0) return;
    setSaving(true);
    try {
      await onEdit(expense._id, { title: title.trim(), category, amount: numAmount });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  if (editing) {
    return (
      <li className="flex flex-col gap-2 rounded-sm2 bg-brass/[0.06] px-2 py-2.5">
        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="edit-input flex-1"
            placeholder="Title"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="edit-input w-28"
            placeholder="Amount"
          />
        </div>
        <div className="flex items-center gap-2">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="edit-input flex-1">
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="rounded-sm2 bg-ink px-3 py-1.5 font-body text-xs font-semibold text-paper transition hover:bg-ink-light disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded-sm2 border border-ink/20 px-3 py-1.5 font-body text-xs font-medium text-ink/70 transition hover:bg-ink/5"
          >
            Cancel
          </button>
        </div>

        <style jsx>{`
          .edit-input {
            border-radius: 6px;
            border: 1px solid rgba(27, 36, 54, 0.2);
            background: #f6f1e6;
            padding: 0.4rem 0.55rem;
            font-family: var(--font-inter), sans-serif;
            font-size: 0.8rem;
            color: #1b2436;
          }
          .edit-input:focus {
            outline: none;
            border-color: #a9782f;
            box-shadow: 0 0 0 3px rgba(169, 120, 47, 0.15);
          }
        `}</style>
      </li>
    );
  }

  return (
    <li className="group flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate font-body text-sm font-medium text-ink">{expense.title}</p>
        <p className="font-body text-xs text-slate-muted">{expense.category}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="font-mono text-sm font-medium tabular-nums text-rust">
          − {formatINR(expense.amount)}
        </span>
        <button
          type="button"
          onClick={startEdit}
          aria-label={`Edit ${expense.title}`}
          className="grid h-6 w-6 shrink-0 place-items-center rounded-sm2 text-ink/30 opacity-0 transition hover:bg-brass/10 hover:text-brass-dark group-hover:opacity-100 focus-visible:opacity-100"
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <path
              d="M9.5 1.5l3 3-8 8-3.5.5.5-3.5 8-8z"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => onDelete(expense._id)}
          aria-label={`Delete ${expense.title}`}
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

function InvestmentRow({ title, sub, amount, onDelete }) {
  return (
    <li className="group flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0">
        <p className="truncate font-body text-sm font-medium text-ink">{title}</p>
        <p className="font-body text-xs text-slate-muted">{sub}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="font-mono text-sm font-medium tabular-nums text-ledger-green">
          − {formatINR(amount)}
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

function Group({ title, count, children, hint }) {
  if (count === 0) return null;
  return (
    <div>
      <div className="flex items-center gap-2 pt-4 pb-1 first:pt-0">
        <h4 className="font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-muted">
          {title}
        </h4>
        <span className="font-mono text-[11px] text-ink/30">{count}</span>
        {hint && <span className="font-body text-[11px] text-brass-dark">{hint}</span>}
      </div>
      <ul className="divide-y divide-ink/8">{children}</ul>
    </div>
  );
}

function SkeletonRow() {
  return (
    <li className="flex items-center justify-between gap-3 py-2.5">
      <div className="min-w-0 flex-1">
        <div className="h-4 w-32 animate-pulse rounded bg-ink/20" />
        <div className="mt-1.5 h-3 w-20 animate-pulse rounded bg-ink/15" />
      </div>
      <div className="h-4 w-16 animate-pulse rounded bg-ink/20" />
    </li>
  );
}

function SkeletonGroup({ title }) {
  return (
    <div>
      <div className="flex items-center gap-2 pt-4 pb-1 first:pt-0">
        <h4 className="font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-muted">
          {title}
        </h4>
        <span className="h-3.5 w-5 animate-pulse rounded bg-ink/15" />
      </div>
      <ul className="divide-y divide-ink/8">
        <SkeletonRow />
        <SkeletonRow />
        <SkeletonRow />
      </ul>
    </div>
  );
}

export default function LedgerList({
  expenses,
  investments,
  loading,
  onEditExpense,
  onDeleteExpense,
  onDeleteInvestment,
}) {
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
        <span className="font-mono text-xs text-slate-muted">{loading ? '…' : `${total} total`}</span>
      </div>

      {loading ? (
        <div className="mt-2 max-h-[420px] overflow-y-auto pr-1">
          <SkeletonGroup title="Fixed expenses" />
          <SkeletonGroup title="Variable expenses" />
          <SkeletonGroup title="Investments" />
        </div>
      ) : total === 0 ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-sm2 border border-dashed border-ink/20 px-6 py-10 text-center">
          <p className="font-display text-base text-ink/70">Nothing logged yet</p>
          <p className="mt-1 font-body text-sm text-slate-muted">
            Add your first fixed expense, variable spend or investment using the form.
          </p>
        </div>
      ) : (
        <div className="mt-2 max-h-[420px] overflow-y-auto pr-1">
          <Group title="Fixed expenses" count={fixed.length} hint="hover a row to edit">
            {fixed.map((e) => (
              <ExpenseRow key={e._id} expense={e} onEdit={onEditExpense} onDelete={onDeleteExpense} />
            ))}
          </Group>

          <Group title="Variable expenses" count={variable.length}>
            {variable.map((e) => (
              <ExpenseRow key={e._id} expense={e} onEdit={onEditExpense} onDelete={onDeleteExpense} />
            ))}
          </Group>

          <Group title="Investments" count={investments.length}>
            {investments.map((i) => (
              <InvestmentRow
                key={i._id}
                title={i.title}
                sub={i.type}
                amount={i.amount}
                onDelete={() => onDeleteInvestment(i._id)}
              />
            ))}
          </Group>
        </div>
      )}
    </section>
  );
}