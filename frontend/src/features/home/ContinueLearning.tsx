"use client";

import Link from "next/link";

import { useLessons } from "@/lib/api/hooks/lessons";

// The "Continue learning" card on the home screen (PROMPTS.md Prompt 4). Shows the lesson to resume:
// the first in-progress one, else the most recent, else an empty state. Uses the existing lessons
// data. LessonSummary has no module title or level, so only "Module X of Y" and the per-module
// progress bar are shown. TODO(redesign): add module title and level once LessonSummary carries them.

export function ContinueLearning() {
  const { data, isPending, isError } = useLessons();

  if (isPending) {
    return (
      <div className="h-full min-h-[152px] animate-pulse rounded-20 border border-line bg-surface-sunken" />
    );
  }
  if (isError || !data) {
    return (
      <div className="flex h-full min-h-[152px] items-center rounded-20 border border-line bg-surface p-5 text-sm text-ink-soft">
        We couldn&apos;t load your lessons.
      </div>
    );
  }

  const lesson = data.find((l) => l.status === "in_progress") ?? data[0] ?? null;
  if (!lesson) {
    return (
      <div className="flex h-full min-h-[152px] flex-col justify-center rounded-20 border border-line bg-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-primary">
          Continue learning
        </p>
        <p className="mt-2 text-ink-soft">Your lessons will appear here.</p>
      </div>
    );
  }

  const total = lesson.modules_total;
  const done = Math.min(lesson.modules_completed, total);
  const current = lesson.status === "completed" ? total : Math.min(done + 1, total);

  return (
    <Link
      href={`/lessons/${lesson.id}`}
      className="flex h-full items-center gap-5 rounded-20 border border-line bg-surface p-4 transition-colors hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative hidden h-[120px] w-[200px] shrink-0 overflow-hidden rounded-12 bg-video-bg sm:block">
        <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">
          <line x1="20" y1="100" x2="190" y2="100" stroke="#3A4566" />
          <line x1="40" y1="10" x2="40" y2="112" stroke="#3A4566" />
          <line x1="30" y1="108" x2="150" y2="20" stroke="#7FA0FF" strokeWidth="2.5" />
          <circle cx="62" cy="84" r="4" fill="#F5A524" />
          <circle cx="128" cy="36" r="4" fill="#F5A524" />
        </svg>
        <span className="absolute bottom-2.5 left-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/90">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#0B1533" aria-hidden="true">
            <path d="M7 4v16l13-8z" />
          </svg>
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-primary">
          Continue learning
        </p>
        <h3 className="mt-1.5 truncate text-xl text-ink">{lesson.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">
          Module {current} of {total}
        </p>
        <div className="mt-3.5 flex gap-1" aria-hidden="true">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-[5px] flex-1 rounded-full ${i < done ? "bg-primary" : "bg-line"}`}
            />
          ))}
        </div>
      </div>
    </Link>
  );
}
