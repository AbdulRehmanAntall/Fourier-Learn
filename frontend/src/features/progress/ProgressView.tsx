"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import type { Schemas } from "@/lib/api/client";
import { useCreateLesson, useLessons } from "@/lib/api/hooks/lessons";
import { useProgress } from "@/lib/api/hooks/progress";

// The progress screen content (PROMPTS.md Prompt 8). Only shows what the backend provides: per-concept
// confidence (the one real data source), "Lessons finished" from the lesson history, and a
// recommendation built on the client from the weakest concept. The week/month/all-time control, the
// other stat cards (minutes, quick checks, I'm lost count), and the learning-days grid are left out
// because there is no data for them (see the summary).

type Concept = Schemas["ConceptConfidence"];

// Confidence levels (Prompt 8): secure blue, building lighter blue, needs-work amber. #8FA6FF is the
// "building" shade from the design; it is a data-viz colour with no token in the palette.
function barClass(pct: number): string {
  return pct >= 70 ? "bg-primary" : pct >= 45 ? "bg-[#8FA6FF]" : "bg-help";
}

export function ProgressView() {
  const progress = useProgress();
  const lessons = useLessons();
  const create = useCreateLesson();
  const router = useRouter();

  if (progress.isPending) {
    return <div className="h-64 animate-pulse rounded-20 border border-line bg-surface-sunken" />;
  }
  if (progress.isError) {
    return (
      <div className="rounded-20 border border-line bg-surface p-6 text-ink-soft">
        We couldn&apos;t load your progress.{" "}
        <button type="button" onClick={() => progress.refetch()} className="font-semibold text-primary">
          Try again
        </button>
      </div>
    );
  }

  const concepts = [...progress.data.concepts].sort((a, b) => b.score - a.score);

  if (concepts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-24 border border-line bg-surface p-12 text-center">
        <h1 className="text-2xl font-bold text-ink">Finish your first lesson to start your map</h1>
        <p className="max-w-md text-ink-soft">
          As you learn, your confidence in each concept builds up here.
        </p>
        <Link
          href="/home"
          className="flex h-11 items-center rounded-12 bg-primary px-6 font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Go to Home
        </Link>
      </div>
    );
  }

  const finished = (lessons.data ?? []).filter((l) => l.status === "completed").length;
  const lowest = concepts[concepts.length - 1] as Concept;
  const suggestion = `Explain ${lowest.name}`;

  function startRecommended() {
    create.mutate(suggestion, {
      onSuccess: (result) => {
        if (result.status === "created") {
          router.push(`/lessons/${(result as Schemas["LessonCreated"]).lesson_id}`);
        }
      },
    });
  }

  return (
    <div>
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-primary">Progress</p>
        <h1 className="mt-2 text-[clamp(2rem,4vw,2.75rem)] tracking-[-0.03em] text-ink">
          Your maths, <span className="font-display font-normal italic">mapped.</span>
        </h1>
      </div>

      <div className="mt-7">
        <div className="inline-flex flex-col rounded-18 border border-line bg-surface px-5 py-4">
          <span className="text-[13px] text-ink-soft">Lessons finished</span>
          <span className="mt-1 text-[34px] font-bold tracking-[-0.02em] text-ink tabular-nums">
            {finished}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-4">
        <section className="min-w-0 flex-[1.5_1_520px] rounded-20 border border-line bg-surface p-6 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg text-ink">Confidence by concept</h2>
            <div className="flex gap-3.5 text-xs text-ink-soft">
              <LegendItem className="bg-primary" label="Secure" />
              <LegendItem className="bg-[#8FA6FF]" label="Building" />
              <LegendItem className="bg-help" label="Needs work" />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-[18px] text-[15px]">
            {concepts.map((c) => {
              const pct = Math.round(c.score * 100);
              return (
                <div key={c.concept_id}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 sm:hidden">
                    <span className="truncate text-ink">{c.name}</span>
                    <span className="font-semibold tabular-nums text-ink-2">{pct}%</span>
                  </div>
                  <div className="sm:grid sm:grid-cols-[180px_minmax(0,1fr)_44px] sm:items-center sm:gap-4">
                    <span className="hidden truncate text-ink sm:block">{c.name}</span>
                    <div className="h-2.5 rounded-full bg-surface-sunken">
                      <div className={`h-2.5 rounded-full ${barClass(pct)}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="hidden text-right font-semibold tabular-nums text-ink-2 sm:block">
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-5 text-[13px] text-ink-soft">
            Estimated from your warm-up, your quick checks and how you watch: rewinds, speed changes
            and I&apos;m lost presses.
          </p>
        </section>

        <section
          data-theme="dark"
          className="relative min-w-0 flex-[1_1_320px] overflow-hidden rounded-20 bg-ink-panel p-6 text-ink"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1 font-math text-[84px] italic text-primary opacity-[0.18]"
          >
            dy⁄dx
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-help-text">
            Recommended next
          </p>
          <h2 className="relative mb-1.5 mt-2.5 text-[22px] leading-[1.3]">
            What is {lowest.name.toLowerCase()}?
          </h2>
          <p className="relative text-sm leading-[1.5] text-ink-2">
            {lowest.topic_area} is your lowest topic. Start a lesson to build it up.
          </p>
          <button
            type="button"
            onClick={startRecommended}
            disabled={create.isPending}
            className="relative mt-[18px] flex h-11 items-center gap-2 rounded-12 bg-on-primary px-[18px] text-sm font-semibold text-ink-panel disabled:opacity-60"
          >
            {create.isPending ? "Starting…" : "Start lesson"}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </section>
      </div>
    </div>
  );
}

function LegendItem({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 rounded-[3px] ${className}`} />
      {label}
    </span>
  );
}
