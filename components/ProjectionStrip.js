'use client';

import { formatINR } from '@/lib/format';

function Stat({ eyebrow, value, caption }) {
  return (
    <div className="flex-1 rounded-sm2 border border-ink/15 bg-paper-card px-4 py-4 shadow-card sm:px-5">
      <p className="font-body text-[11px] uppercase tracking-[0.12em] text-slate-muted">{eyebrow}</p>
      <p className="mt-1.5 font-display text-2xl font-semibold tabular-nums text-ink sm:text-[26px]">
        {value}
      </p>
      {caption && <p className="mt-1 font-body text-xs text-slate-muted">{caption}</p>}
    </div>
  );
}

export default function ProjectionStrip({ summary }) {
  const avg = summary?.avgSavings ?? 0;
  const historyLen = summary?.history?.length ?? 0;
  const basis = historyLen > 1 ? `avg of last ${Math.min(historyLen, 6)} months` : 'based on this month';

  return (
    <section aria-label="Savings projections" className="mt-5">
      <h3 className="mb-2.5 font-body text-[11px] uppercase tracking-[0.14em] text-slate-muted">
        If you keep this up
      </h3>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Stat eyebrow="Avg. monthly savings" value={formatINR(avg)} caption={basis} />
        <Stat
          eyebrow="In 6 months"
          value={avg > 0 ? formatINR(summary.sixMonthProjection) : '—'}
          caption={avg > 0 ? 'projected total saved' : 'add entries to project'}
        />
        <Stat
          eyebrow="In 12 months"
          value={avg > 0 ? formatINR(summary.twelveMonthProjection) : '—'}
          caption={avg > 0 ? 'projected total saved' : 'add entries to project'}
        />
      </div>

      {avg > 0 && summary?.goalProjections?.length > 0 && (
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          {summary.goalProjections.map((g) => (
            <div
              key={g.goal}
              className="flex-1 rounded-sm2 border border-brass/30 bg-brass/[0.07] px-4 py-3.5 sm:px-5"
            >
              <p className="font-body text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                To reach {formatINR(g.goal)}
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-ink">
                {g.monthsNeeded ? `${g.monthsNeeded} month${g.monthsNeeded > 1 ? 's' : ''}` : '—'}
              </p>
            </div>
          ))}
        </div>
      )}

      {avg <= 0 && (
        <p className="mt-3 rounded-sm2 border border-rust/30 bg-rust/[0.06] px-4 py-3 font-body text-sm text-rust">
          Your average savings are at zero or negative — goal timelines will show once you're saving something each month.
        </p>
      )}
    </section>
  );
}
