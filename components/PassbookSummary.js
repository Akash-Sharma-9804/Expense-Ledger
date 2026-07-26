'use client';

import { formatINR } from '@/lib/format';

function Row({ label, value, tone = 'ink', muted }) {
  const toneClass =
    tone === 'green' ? 'text-ledger-green' : tone === 'rust' ? 'text-rust' : 'text-ink';
  return (
    <div className="flex items-baseline py-1.5">
      <span className={`font-body text-[13px] uppercase tracking-[0.08em] ${muted ? 'text-slate-muted' : 'text-ink/70'}`}>
        {label}
      </span>
      <span className="dot-leader" aria-hidden="true" />
      <span className={`font-mono text-[15px] font-medium tabular-nums ${toneClass}`}>{value}</span>
    </div>
  );
}

export default function PassbookSummary({ summary, loading }) {
  const savings = summary?.savings ?? 0;
  const isPositive = savings >= 0;

  return (
    <section
      aria-label="This month's passbook summary"
      className="perforated-edge relative overflow-hidden rounded-sm2 border border-ink/15 bg-paper-card pl-6 pr-5 py-6 shadow-card sm:pl-8 sm:pr-8"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-brass-dark">
          Passbook Summary
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-widest text-slate-muted">
          {loading ? 'updating…' : 'live'}
        </span>
      </div>

      <div className="mt-4 divide-y divide-ink/10">
        <Row label="Salary credited" value={formatINR(summary?.salary)} tone="green" />
        <Row label="Fixed outgoings" value={`− ${formatINR(summary?.fixedTotal)}`} tone="rust" />
        <Row label="Variable spends" value={`− ${formatINR(summary?.variableTotal)}`} tone="rust" />
        <Row label="Invested away" value={`− ${formatINR(summary?.investmentTotal)}`} tone="rust" />
      </div>

      <div className="mt-3 border-t-2 border-double border-ink/25 pt-3">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <p className="font-body text-[13px] uppercase tracking-[0.08em] text-slate-muted">
              {isPositive ? 'Saved this month' : 'Shortfall this month'}
            </p>
            <p
              className={`mt-1 font-display text-4xl font-semibold tabular-nums sm:text-5xl ${
                isPositive ? 'text-ledger-green' : 'text-rust'
              }`}
            >
              {formatINR(Math.abs(savings))}
            </p>
          </div>

          <div
            className={`hidden shrink-0 -rotate-6 select-none rounded-sm2 border-[3px] px-3 py-2 text-center font-display font-bold uppercase tracking-widest shadow-stamp animate-stampIn sm:block ${
              isPositive
                ? 'border-ledger-green text-ledger-green'
                : 'border-rust text-rust'
            }`}
            style={{ opacity: 0.85 }}
          >
            <span className="block text-[10px] leading-none">{isPositive ? 'On' : 'Off'}</span>
            <span className="block text-[13px] leading-tight">Track</span>
          </div>
        </div>
      </div>
    </section>
  );
}
