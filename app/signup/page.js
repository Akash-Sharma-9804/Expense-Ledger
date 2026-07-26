'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not create account');
      router.push('/');
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm rounded-sm2 border border-ink/15 bg-paper-card p-7 shadow-card sm:p-8">
        <p className="font-body text-[11px] uppercase tracking-[0.2em] text-brass-dark">
          The Ledger
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink">Open your ledger</h1>
        <p className="mt-1 font-body text-sm text-slate-muted">
          Your own private account — nobody else can see your numbers.
        </p>

        {error && (
          <div className="mt-4 rounded-sm2 border border-rust/40 bg-rust/[0.08] px-3.5 py-2.5 font-body text-sm text-rust">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[12px] font-medium uppercase tracking-[0.06em] text-slate-muted">
              Name
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Akash"
              className="input"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[12px] font-medium uppercase tracking-[0.06em] text-slate-muted">
              Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[12px] font-medium uppercase tracking-[0.06em] text-slate-muted">
              Password
            </span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="input"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 rounded-sm2 bg-ink px-4 py-2.5 font-body text-sm font-semibold text-paper transition hover:bg-ink-light disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-5 text-center font-body text-sm text-slate-muted">
          Already have one?{' '}
          <Link href="/login" className="font-medium text-brass-dark underline underline-offset-2">
            Log in
          </Link>
        </p>
      </div>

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
    </main>
  );
}
