'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

/* ── Icons ── */
function EyeIcon({ open }) {
  if (open) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted/70">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted/70">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-muted/70">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/* ── Floating background icons ── */
function FloatingIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="floating-icon" style={{ left: '8%', top: '15%', animationDelay: '0s', animationDuration: '7s' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C79A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.65">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v12" />
          <path d="M15 9.5c-.8-1-2.2-1.5-3-1.5-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '85%', top: '22%', animationDelay: '1.2s', animationDuration: '8s' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C79A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
          <rect width="20" height="12" x="2" y="6" rx="2" />
          <circle cx="12" cy="12" r="3" />
          <path d="M6 10h.01M18 14h.01" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '12%', top: '70%', animationDelay: '2.5s', animationDuration: '9s' }}>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#A9782F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
          <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-8-.5-10 3.5-1 2-1 5.5 0 7.5" />
          <path d="M2 19a2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1" />
          <path d="M9 21c0-1.5 1-2 2-2s2 .5 2 2" />
          <circle cx="16" cy="9" r="1.5" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '78%', top: '65%', animationDelay: '0.8s', animationDuration: '7.5s' }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2F5D42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '50%', top: '10%', animationDelay: '3s', animationDuration: '8.5s' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C79A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
          <path d="M6 3h12l4 6-10 13L2 9Z" />
          <path d="m11 3-3 6h8l-3-6" />
          <path d="M2 9h20" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '90%', top: '82%', animationDelay: '4s', animationDuration: '9s' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#A9782F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
          <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
          <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
          <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '25%', top: '88%', animationDelay: '1.8s', animationDuration: '7s' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C79A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8" />
          <path d="M9 12h6" />
        </svg>
      </div>

      <div className="floating-icon" style={{ left: '65%', top: '85%', animationDelay: '2.2s', animationDuration: '8s' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2F5D42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.45">
          <line x1="12" x2="12" y1="20" y2="10" />
          <line x1="18" x2="18" y1="20" y2="4" />
          <line x1="6" x2="6" y1="20" y2="16" />
        </svg>
      </div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12 bg-paper bg-paper-fiber bg-fiber-sm">
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brass/60 to-transparent" />

      <FloatingIcons />

      <div className="relative z-10 w-full max-w-sm">
        <div className="pointer-events-none absolute -top-3 -left-3 h-8 w-8 rounded-full border-2 border-brass/30 animate-riseIn" style={{ animationDelay: '0.1s' }} />
        <div className="pointer-events-none absolute -bottom-3 -right-3 h-8 w-8 rounded-full border-2 border-brass/30 animate-riseIn" style={{ animationDelay: '0.2s' }} />

        <div className="rounded-sm2 border border-ink/10 bg-paper-card/80 p-7 shadow-card backdrop-blur-sm sm:p-8 animate-riseIn" style={{ animationDelay: '0.05s' }}>
          <div className="flex items-center gap-2 animate-riseIn" style={{ animationDelay: '0.15s' }}>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-paper-line" />
            <p className="shrink-0 font-body text-[10px] uppercase tracking-[0.25em] text-brass-dark">
              The Ledger
            </p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-paper-line" />
          </div>

          <h1 className="mt-4 text-center font-display text-2xl font-semibold text-ink animate-riseIn" style={{ animationDelay: '0.2s' }}>
            Open your ledger
          </h1>
          <p className="mt-1.5 text-center font-body text-sm text-slate-muted leading-relaxed animate-riseIn" style={{ animationDelay: '0.25s' }}>
            Your own private account — nobody else can see your numbers.
          </p>

          {error && (
            <div className="mt-4 animate-riseIn rounded-sm2 border border-rust/40 bg-rust/[0.08] px-3.5 py-2.5 font-body text-sm text-rust" style={{ animationDelay: '0.3s' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 animate-riseIn" style={{ animationDelay: '0.3s' }}>
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.08em] text-slate-muted">
                Name
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2">
                  <UserIcon />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Akash"
                  className="input-auth pl-9"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5 animate-riseIn" style={{ animationDelay: '0.35s' }}>
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.08em] text-slate-muted">
                Email
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2">
                  <MailIcon />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-auth pl-9"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5 animate-riseIn" style={{ animationDelay: '0.4s' }}>
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.08em] text-slate-muted">
                Password
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2">
                  <LockIcon />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="input-auth pl-9 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-muted/70 transition hover:text-ink"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 animate-riseIn rounded-sm2 bg-ink px-4 py-2.5 font-body text-sm font-semibold text-paper shadow-md shadow-ink/20 transition hover:bg-ink-light hover:shadow-lg hover:shadow-ink/25 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]"
              style={{ animationDelay: '0.45s' }}
            >
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3 animate-riseIn" style={{ animationDelay: '0.5s' }}>
            <div className="h-px flex-1 bg-paper-line" />
            <span className="font-body text-[11px] uppercase tracking-wider text-slate-muted/60">or</span>
            <div className="h-px flex-1 bg-paper-line" />
          </div>

          <p className="mt-5 text-center font-body text-sm text-slate-muted animate-riseIn" style={{ animationDelay: '0.55s' }}>
            Already have one?{' '}
            <Link href="/login" className="font-medium text-brass-dark underline underline-offset-2 transition hover:text-brass">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
