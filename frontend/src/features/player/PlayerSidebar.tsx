"use client";

import Link from "next/link";
import { useState } from "react";

import type { Schemas } from "@/lib/api/client";
import { useLessons } from "@/lib/api/hooks/lessons";

// The lesson player's left sidebar (PROMPTS.md Prompt 6, from design-reference/05-lesson-player-dark.html):
// "THIS LESSON" shows the current lesson's modules with their live state, and "YOUR LESSONS" lists the
// student's other lessons (the recent-lessons data), each a client-side link into the player. The list
// scrolls on its own; the page never does.

type Lesson = Schemas["Lesson"];
type ModuleSummary = Schemas["ModuleSummary"];

type ModuleState = "done" | "playing" | "ready" | "building" | "failed";

function moduleState(m: ModuleSummary, currentModuleId: number | null): ModuleState {
  if (m.id === currentModuleId) return "playing";
  if (m.completed) return "done";
  if (m.render_status === "ready") return "ready";
  if (m.render_status === "failed") return "failed";
  return "building";
}

/** Up to two initials from a lesson title, for the thumbnail (no formula data exists for it). */
function initialsOf(title: string): string {
  const words = title.split(/\s+/).filter((w) => w.length > 2);
  const picked = (words.length ? words : title.split(/\s+/)).slice(0, 2);
  return picked.map((w) => w[0]?.toUpperCase() ?? "").join("") || "FL";
}

function relativeDate(iso: string): string {
  const day = (d: Date) =>
    Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
  const days = day(new Date()) - day(new Date(iso));
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return new Date(iso).toLocaleDateString(undefined, { weekday: "short" });
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

export function PlayerSidebar({
  lesson,
  currentLessonId,
  currentModuleId,
}: {
  lesson: Lesson | undefined;
  currentLessonId: number;
  currentModuleId: number | null;
}) {
  const lessons = useLessons();
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  const filtered = (lessons.data ?? []).filter((l) =>
    l.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <aside className="flex h-full w-[308px] shrink-0 flex-col border-r border-line bg-surface-sunken">
      <div className="px-4 pb-2 pt-[18px]">
        <p className="mx-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
          This lesson
        </p>
        {lesson ? (
          <ol className="mt-2.5 flex flex-col gap-0.5 text-sm">
            {lesson.modules.map((m) => (
              <ModuleRow key={m.id} module={m} state={moduleState(m, currentModuleId)} />
            ))}
          </ol>
        ) : (
          <div className="mt-2.5 flex flex-col gap-2" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-7 animate-pulse rounded-lg bg-surface-raised" />
            ))}
          </div>
        )}
      </div>

      <div className="mx-4 my-2 h-px bg-line" />

      <div className="flex items-center justify-between px-4 pt-3">
        <p className="mx-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
          Your lessons
        </p>
        <button
          type="button"
          aria-label="Search lessons"
          aria-pressed={searching}
          onClick={() => setSearching((s) => !s)}
          className="grid h-[30px] w-[30px] place-items-center rounded-lg text-ink-soft hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
      </div>

      {searching && (
        <div className="px-4 pt-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter lessons"
            aria-label="Filter lessons"
            autoFocus
            className="h-9 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-primary"
          />
        </div>
      )}

      <ul className="mt-1.5 flex min-h-0 flex-1 flex-col gap-0.5 overflow-auto px-4">
        {filtered.map((l) => {
          const current = l.id === currentLessonId;
          return (
            <li key={l.id}>
              <Link
                href={`/lessons/${l.id}`}
                aria-current={current ? "page" : undefined}
                className={`flex items-center gap-3 rounded-[10px] p-2 ${
                  current ? "bg-surface-raised text-ink" : "text-ink-2 hover:bg-surface-raised"
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
              >
                <span className="grid h-9 w-14 shrink-0 place-items-center rounded-md bg-video-bg font-math text-xs italic text-primary-hover">
                  {initialsOf(l.title)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{l.title}</span>
                  <span className="block text-xs text-ink-soft">
                    {current
                      ? "Watching now"
                      : `${l.modules_total} module${l.modules_total === 1 ? "" : "s"} · ${relativeDate(l.started_at)}`}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
        {lessons.data && filtered.length === 0 && (
          <li className="px-2 py-3 text-xs text-ink-soft">No lessons found.</li>
        )}
      </ul>

      <div className="p-4">
        <Link
          href="/home"
          className="flex h-11 items-center justify-center gap-2 rounded-12 bg-primary text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-sunken"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Ask a new question
        </Link>
      </div>
    </aside>
  );
}

function ModuleRow({ module: m, state }: { module: ModuleSummary; state: ModuleState }) {
  const label = `Module ${m.sequence_no}: ${m.title}`;
  return (
    <li
      aria-current={state === "playing" ? "true" : undefined}
      className={`flex items-center gap-3 rounded-[10px] px-2 py-[9px] ${
        state === "playing"
          ? "bg-surface-raised text-ink shadow-[inset_0_0_0_1px_var(--border-strong)]"
          : state === "building"
            ? "text-ink-soft"
            : "text-ink-2"
      }`}
      title={label}
    >
      {state === "done" && (
        <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-primary-soft">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
            className="text-primary-hover"
          >
            <path d="M5 12l5 5 9-10" />
          </svg>
        </span>
      )}
      {state === "playing" && (
        <span
          aria-hidden="true"
          className="flex h-[22px] w-[22px] shrink-0 items-end justify-center gap-[2px] pb-[5px]"
        >
          <span className="fl-eq-bar bg-primary-hover" style={{ height: "10px" }} />
          <span
            className="fl-eq-bar bg-primary-hover"
            style={{ height: "14px", animationDelay: "-0.3s" }}
          />
          <span
            className="fl-eq-bar bg-primary-hover"
            style={{ height: "8px", animationDelay: "-0.6s" }}
          />
        </span>
      )}
      {state === "ready" && (
        <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-[1.5px] border-line-strong text-[11px] text-ink-soft">
          {m.sequence_no}
        </span>
      )}
      {(state === "building" || state === "failed") && (
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          className={
            state === "building" ? "shrink-0 animate-spin motion-reduce:animate-none" : "shrink-0"
          }
          aria-hidden="true"
        >
          <circle
            cx="11"
            cy="11"
            r="8"
            fill="none"
            className="stroke-line-strong"
            strokeWidth="2.5"
          />
          {state === "building" && (
            <path
              d="M11 3a8 8 0 0 1 8 8"
              fill="none"
              className="stroke-primary-hover"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
        </svg>
      )}

      <span className={`truncate ${state === "playing" ? "font-semibold" : ""}`}>{m.title}</span>
      <span className="ml-auto shrink-0 text-xs text-ink-soft">
        {state === "playing"
          ? "Playing"
          : state === "ready"
            ? "Ready"
            : state === "building"
              ? "Building"
              : state === "failed"
                ? "Unavailable"
                : ""}
      </span>
    </li>
  );
}
