import type { ReactNode } from "react";

import { Logo } from "@/components/ds/Logo";

// The minimal 64px header shared by all three diagnostic screens (PROMPTS.md onboarding redesign):
// the logo on the left (not a link, so it never pulls the student out of the flow), an optional
// centred item (the progress bar) and an optional right item (the screen-specific status).
export function DiagnosticHeader({ center, right }: { center?: ReactNode; right?: ReactNode }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-surface px-4 sm:px-8">
      <span className="flex shrink-0 items-center text-ink">
        <Logo />
      </span>
      {center ? (
        <div className="flex min-w-0 flex-1 justify-center">{center}</div>
      ) : (
        <div className="flex-1" />
      )}
      {right && <div className="flex shrink-0 items-center">{right}</div>}
    </header>
  );
}
