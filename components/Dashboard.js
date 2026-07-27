'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MonthPicker from './MonthPicker';
import PassbookSummary from './PassbookSummary';
import ProjectionStrip from './ProjectionStrip';
import EntryForm from './EntryForm';
import LedgerList from './LedgerList';
import { currentMonthKey, shiftMonth, isCurrentOrFutureMonth } from '@/lib/format';

async function jsonFetch(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (res.status === 401) {
    window.location.href = '/login';
    throw new Error('Not logged in');
  }
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export default function Dashboard() {
  const router = useRouter();
  const [month, setMonth] = useState(currentMonthKey());
  const [user, setUser] = useState(null);
  const [summary, setSummary] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => setUser(d.user));
  }, []);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  const loadAll = useCallback(async (m) => {
    setLoading(true);
    setError('');
    try {
      // Auto-carry forward last known salary + fixed expenses into this month
      // if it doesn't have its own yet — only when moving into the current or
      // a future month, never rewriting older history when browsing back.
      if (isCurrentOrFutureMonth(m)) {
        await jsonFetch(`/api/carry-forward?month=${m}`, { method: 'POST' });
      }

      const [summaryData, expensesData, investmentsData] = await Promise.all([
        jsonFetch(`/api/summary?month=${m}`),
        jsonFetch(`/api/expenses?month=${m}`),
        jsonFetch(`/api/investments?month=${m}`),
      ]);
      setSummary(summaryData);
      setExpenses(expensesData.expenses || []);
      setInvestments(investmentsData.investments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll(month);
  }, [month, loadAll]);

  function changeMonth(delta) {
    setMonth((m) => shiftMonth(m, delta));
  }

  async function handleAddSalary(payload) {
    await jsonFetch('/api/salary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await loadAll(month);
  }

  async function handleAddExpense(payload) {
    await jsonFetch('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await loadAll(month);
  }

  async function handleAddInvestment(payload) {
    await jsonFetch('/api/investments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await loadAll(month);
  }

  async function handleEditExpense(id, updates) {
    await jsonFetch(`/api/expenses/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    await loadAll(month);
  }

  async function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e._id !== id));
    await jsonFetch(`/api/expenses/${id}`, { method: 'DELETE' });
    await loadAll(month);
  }

  async function handleDeleteInvestment(id) {
    setInvestments((prev) => prev.filter((i) => i._id !== id));
    await jsonFetch(`/api/investments/${id}`, { method: 'DELETE' });
    await loadAll(month);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.2em] text-brass-dark">
            {user ? `${user.name}'s ledger` : 'Personal finance, kept honestly'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
            The Ledger
          </h1>
          <p className="mt-1 max-w-md font-body text-sm text-slate-muted">
            Log your salary, fixed bills, spending and investments — see what's actually left over, month after month.
          </p>
        </div>
        <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
          <MonthPicker month={month} onChange={changeMonth} />
          <button
            type="button"
            onClick={handleLogout}
            className="font-body text-xs font-medium text-slate-muted underline underline-offset-2 transition hover:text-ink"
          >
            Log out
          </button>
        </div>
      </header>

      {error && (
        <div className="mt-6 rounded-sm2 border border-rust/40 bg-rust/[0.08] px-4 py-3 font-body text-sm text-rust">
          {error}. Make sure <code className="font-mono">MONGODB_URI</code> is set correctly.
        </div>
      )}

      <div className="mt-6">
        <PassbookSummary summary={summary} loading={loading} />
        <ProjectionStrip summary={summary} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <EntryForm
          month={month}
          existingSalary={summary?.salary || 0}
          onAddSalary={handleAddSalary}
          onAddExpense={handleAddExpense}
          onAddInvestment={handleAddInvestment}
        />
        <LedgerList
          expenses={expenses}
          investments={investments}
          loading={loading}
          onEditExpense={handleEditExpense}
          onDeleteExpense={handleDeleteExpense}
          onDeleteInvestment={handleDeleteInvestment}
        />
      </div>

      <footer className="mt-10 border-t border-ink/10 pt-5 text-center font-body text-sm text-slate-muted">
  Created by{" "}
  <a
    href="https://akash-sharma-9804.github.io/portfolio/"
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-primary hover:underline"
  >
    Akash Sharma
  </a>{" "}
  •{" "}
  <a
    href="https://github.com/Akash-Sharma-9804"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-primary hover:underline"
  >
    GitHub
  </a>{" "}
  •{" "}
  <a
    href="https://akash-sharma-9804.github.io/portfolio/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-primary hover:underline"
  >
    Portfolio
  </a>
</footer>
    </div>
  );
}