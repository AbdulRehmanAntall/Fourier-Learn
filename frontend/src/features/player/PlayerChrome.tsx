"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

import { Logo } from "@/components/ds/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Schemas } from "@/lib/api/client";
import { useMe } from "@/lib/api/hooks/auth";

import { PlayerSidebar } from "./PlayerSidebar";

// The full-screen lesson-player shell (PROMPTS.md Prompt 6, from design-reference/05-lesson-player-dark.html):
// at 1024px and wider it is exactly one viewport tall and never scrolls. Below 1024px the sidebar
// becomes a slide-in drawer opened from the header menu button, and the page can scroll.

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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentModule = lesson?.modules.find((m) => m.id === currentModuleId) ?? null;

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink lg:h-dvh lg:overflow-hidden">
      <header className="flex h-[60px] shrink-0 items-center gap-3 border-b border-line pl-4 pr-5 sm:pl-6">
        <button
          type="button"
          aria-label="Show lessons"
          onClick={() => setDrawerOpen(true)}
          className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link
          href="/home"
          className="flex items-center rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Logo />
        </Link>
        <span className="ml-[46px] hidden h-[22px] w-px bg-line lg:block" />
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap text-sm text-ink-soft"
        >
          <span className="truncate">{lesson?.title ?? "Lesson"}</span>
          {currentModule && (
            <>
              <span aria-hidden="true">›</span>
              <span className="hidden truncate font-medium text-ink sm:inline">
                Module {currentModule.sequence_no} · {currentModule.title}
              </span>
            </>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {level != null && (
            <span className="hidden rounded-pill border border-line-strong px-3 py-[5px] text-[13px] text-ink-2 sm:inline">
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
        {drawerOpen && (
          <button
            type="button"
            aria-label="Close lessons"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}
        <div
          className={`fixed inset-y-0 left-0 z-50 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${
            drawerOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <PlayerSidebar lesson={lesson} currentLessonId={lessonId} currentModuleId={currentModuleId} />
        </div>
        <main className="flex min-w-0 flex-1 flex-col lg:overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
