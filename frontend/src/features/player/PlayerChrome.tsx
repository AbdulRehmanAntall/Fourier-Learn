"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { Logo } from "@/components/ds/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Schemas } from "@/lib/api/client";
import { useMe } from "@/lib/api/hooks/auth";

import { PlayerSidebar } from "./PlayerSidebar";

// The full-screen lesson-player shell (PROMPTS.md Prompt 6, from design-reference/05-lesson-player-dark.html):
// exactly one viewport tall, never scrolls. A 60px header with the breadcrumb and a 308px sidebar
// wrap the main area (the player, passed as children). Stage 1 keeps the existing player inside;
// Stage 2 moves the controls into the video frame.

type Lesson = Schemas["Lesson"];

function initialsOf(name?: string | null): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FL";
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "")).toUpperCase() || "FL";
}

export function PlayerChrome({
  lesson,
  lessonId,
  currentModuleId,
  level,
  children,
}: {
  lesson: Lesson | undefined;
  lessonId: number;
  currentModuleId: number | null;
  level: number | null;
  children: ReactNode;
}) {
  const { data: me } = useMe();
  const currentModule = lesson?.modules.find((m) => m.id === currentModuleId) ?? null;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-ink">
      <header className="flex h-[60px] shrink-0 items-center gap-4 border-b border-line pl-6 pr-5">
        <Link
          href="/home"
          className="flex items-center rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Logo />
        </Link>
        <span className="ml-[46px] h-[22px] w-px bg-line" />
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap text-sm text-ink-soft"
        >
          <span className="truncate">{lesson?.title ?? "Lesson"}</span>
          {currentModule && (
            <>
              <span aria-hidden="true">›</span>
              <span className="truncate font-medium text-ink">
                Module {currentModule.sequence_no} · {currentModule.title}
              </span>
            </>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {level != null && (
            <span className="rounded-pill border border-line-strong px-3 py-[5px] text-[13px] text-ink-2">
              Level {level} of 3
            </span>
          )}
          <ThemeToggle className="grid h-9 w-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
          <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-primary text-[13px] font-semibold text-on-primary" aria-hidden="true">
            {initialsOf(me?.name)}
          </span>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <PlayerSidebar lesson={lesson} currentLessonId={lessonId} currentModuleId={currentModuleId} />
        <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
