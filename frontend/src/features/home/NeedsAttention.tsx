"use client";

import Link from "next/link";

import { useProgress } from "@/lib/api/hooks/progress";

// The "Needs attention" card on the home screen (PROMPTS.md Prompt 4): the three lowest-confidence
// concepts with bars (amber below 45%, blue otherwise) and a link to the full map. Uses the existing
// progress data; shows a prompt to finish a lesson when there is no data yet.

export function NeedsAttention() {
  const { data, isPending, isError } = useProgress();

  if (isPending) {
    return (
      <div className="h-full min-h-[152px] animate-pulse rounded-20 border border-line bg-surface-sunken" />
    );
  }
  if (isError || !data) {
    return (
      <div className="flex h-full min-h-[152px] items-center rounded-20 border border-line bg-surface p-5 text-sm text-ink-soft">
        We couldn&apos;t load your map.
      </div>
    );
  }

  if (data.concepts.length === 0) {
    return (
      <div className="rounded-20 border border-line bg-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-soft">
          Needs attention
        </p>
        <p className="mt-3 text-sm text-ink-soft">Finish a lesson to see your map.</p>
      </div>
    );
  }

  const lowest = [...data.concepts].sort((a, b) => a.score - b.score).slice(0, 3);

  return (
    <div className="rounded-20 border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-soft">
          Needs attention
        </p>
        <Link
          href="/progress"
          className="rounded text-[13px] font-semibold text-primary hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Map
        </Link>
      </div>

      <div className="mt-3.5 flex flex-col gap-3 text-sm">
        {lowest.map((c) => {
          const pct = Math.round(c.score * 100);
          const amber = pct < 45;
          return (
            <div key={c.concept_id}>
              <div className="flex justify-between gap-3">
                <span className="truncate text-ink">{c.name}</span>
                <span className="shrink-0 tabular-nums text-ink-soft">{pct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-surface-sunken">
                <div
                  className={`h-1.5 rounded-full ${amber ? "bg-help" : "bg-primary"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
