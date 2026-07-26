'use client';

import { monthLabel } from '@/lib/format';

export default function MonthPicker({ month, onChange }) {
  return (
    <div className="flex items-center gap-1 rounded-sm2 border border-ink/15 bg-paper-card/70 px-1.5 py-1.5">
      <button
        type="button"
        aria-label="Previous month"
        onClick={() => onChange(-1)}
        className="grid h-8 w-8 place-items-center rounded-sm2 text-ink/70 transition hover:bg-ink/10 hover:text-ink"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <span className="min-w-[140px] text-center font-mono text-sm tracking-wide text-ink">
        {monthLabel(month)}
      </span>
      <button
        type="button"
        aria-label="Next month"
        onClick={() => onChange(1)}
        className="grid h-8 w-8 place-items-center rounded-sm2 text-ink/70 transition hover:bg-ink/10 hover:text-ink"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
