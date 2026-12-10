"use client";

import Link from "next/link";

import { ThemeToggle } from "@/components/ThemeToggle";

import { AvatarMenu } from "./AvatarMenu";
import { Logo } from "./Logo";

// The signed-in top bar (PROMPTS.md Prompt 1, from design-reference/03-home-ask.html): logo, the
// Learn / My lessons / Progress tabs with an active state, an optional streak pill, the theme toggle,
// and the avatar account menu (with Log out). Pass `active` to highlight the current tab.

type Tab = "learn" | "lessons" | "progress";

const TABS: { id: Tab; label: string; href: string }[] = [
  { id: "learn", label: "Learn", href: "/home" },
  // TODO(redesign): there is no lessons-index route yet. Point "My lessons" at it once one exists
  // (the player sidebar lists a student's lessons in Prompt 6); it falls back to /home for now.
  { id: "lessons", label: "My lessons", href: "/home" },
  { id: "progress", label: "Progress", href: "/progress" },
];

export function AppHeader({
  active,
  streakDays,
}: {
  active?: Tab;
  // No streak data exists in the backend yet, so the pill is hidden unless a value is passed.
  streakDays?: number;
}) {
  return (
    <header className="relative flex h-16 items-center gap-6 border-b border-line bg-surface/85 px-8 backdrop-blur">
      <Link
        href="/home"
        className="rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Logo />
      </Link>

      <nav className="ml-4 flex gap-1 text-sm font-medium">
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-[10px] px-3.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive ? "bg-surface-sunken text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-3">
        {typeof streakDays === "number" && (
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-help-soft px-3 py-1.5 text-[13px] font-semibold text-help-text">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="text-help"
            >
              <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
            </svg>
            {streakDays}-day streak
          </span>
        )}

        <ThemeToggle className="grid h-[38px] w-[38px] place-items-center rounded-[10px] border border-line bg-surface text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />

        <AvatarMenu />
      </div>
    </header>
  );
}
