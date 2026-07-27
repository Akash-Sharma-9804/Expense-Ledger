'use client';

import { useEffect, useState } from 'react';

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

const INVESTMENT_TYPES = [
  'SIP/Mutual Fund',
  'Stocks',
  'Fixed Deposit',
  'Gold',
  'PPF/EPF',
  'Crypto',
  'Other',
];

const TABS = [
  { id: 'salary', label: 'Salary' },
  { id: 'fixed', label: 'Fixed expense' },
  { id: 'variable', label: 'Variable expense' },
  { id: 'investment', label: 'Investment' },
];

export default function EntryForm({ month, existingSalary, onAddSalary, onAddExpense, onAddInvestment }) {
  const [tab, setTab] = useState('fixed');
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [invType, setInvType] = useState(INVESTMENT_TYPES[0]);
  const [note, setNote] = useState('');

  // When switching to the salary tab (or the month changes), prefill with
  // whatever salary is already on record — editing is then just changing
  // this number and hitting save, which overwrites that month's salary.
  useEffect(() => {
    if (tab === 'salary') {
      setAmount(existingSalary ? String(existingSalary) : '');
    }
  }, [tab, month, existingSalary]);

  function resetFields() {
    setTitle('');
    setAmount('');
    setNote('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) return;

    setSubmitting(true);
    try {
      if (tab === 'salary') {
        await onAddSalary({ month, amount: numAmount, note });
        setNote('');
      } else if (tab === 'fixed' || tab === 'variable') {
        if (!title.trim()) return;
        await onAddExpense({ month, title, category, type: tab, amount: numAmount });
        resetFields();
      } else if (tab === 'investment') {
        if (!title.trim()) return;
        await onAddInvestment({ month, title, type: invType, amount: numAmount });
        resetFields();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      aria-label="Add a ledger entry"
      className="rounded-sm2 border border-ink/15 bg-paper-card p-5 shadow-card sm:p-6"
    >
      <h3 className="font-display text-lg font-semibold text-ink">Add an entry</h3>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Entry type">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-sm2 border px-3 py-1.5 font-body text-[13px] font-medium transition ${
              tab === t.id
                ? 'border-ink bg-ink text-paper'
                : 'border-ink/20 bg-transparent text-ink/70 hover:border-ink/40 hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
        {tab === 'salary' && (
          <>
            <Field label="Monthly salary (₹)">
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 45000"
                className="input"
              />
            </Field>
            <Field label="Note (optional)">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. after tax"
                className="input"
              />
            </Field>
          </>
        )}

        {(tab === 'fixed' || tab === 'variable') && (
          <>
            <Field label="What was it for?">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={tab === 'fixed' ? 'e.g. House rent' : 'e.g. Weekend dinner'}
                className="input"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Category">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input"
                >
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Amount (₹)">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 1200"
                  className="input"
                />
              </Field>
            </div>
          </>
        )}

        {tab === 'investment' && (
          <>
            <Field label="What did you invest in?">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Nifty index fund SIP"
                className="input"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Type">
                <select value={invType} onChange={(e) => setInvType(e.target.value)} className="input">
                  {INVESTMENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Amount (₹)">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="input"
                />
              </Field>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 rounded-sm2 bg-ink px-4 py-2.5 font-body text-sm font-semibold text-paper transition hover:bg-ink-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Saving…' : tab === 'salary' ? 'Save salary' : 'Add to ledger'}
        </button>
      </form>

      <style jsx>{`
        .input {
          width: 100%;
          border-radius: 6px;
          border: 1px solid rgba(27, 36, 54, 0.2);
          background: #f6f1e6;
          padding: 0.55rem 0.7rem;
          font-family: var(--font-inter), sans-serif;
          font-size: 0.875rem;
          color: #1b2436;
        }
        .input:focus {
          outline: none;
          border-color: #a9782f;
          box-shadow: 0 0 0 3px rgba(169, 120, 47, 0.15);
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-body text-[12px] font-medium uppercase tracking-[0.06em] text-slate-muted">
        {label}
      </span>
      {children}
    </label>
  );
}