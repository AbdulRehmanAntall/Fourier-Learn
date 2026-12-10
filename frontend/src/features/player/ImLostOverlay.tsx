"use client";

import { Spinner, useElapsedSeconds } from "./GeneratingScreen";

// Over the paused player while a simpler version is made (PROMPTS.md Prompt 6, docs/frontend.md §6.7):
// the frame is dimmed and blurred behind a small card. The target is at most 90s (§4.4.1); after that
// the student can go back to watching, and is offered the simpler version if it arrives later.

const LONG_WAIT_S = 90;

export function ImLostOverlay({ onKeepWatching }: { onKeepWatching(): void }) {
  const elapsed = useElapsedSeconds();
  const long = elapsed >= LONG_WAIT_S;

  return (
    <div
      role="status"
      className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 p-6 text-center backdrop-blur-sm"
    >
      <div className="flex max-w-xs flex-col items-center gap-3 rounded-18 border border-line-strong bg-surface px-7 py-6 text-ink shadow-[0_20px_50px_rgba(0,0,0,.45)]">
        <Spinner className="size-8 text-primary" />
        <p className="text-lg font-semibold">
          {long ? "This is taking longer than usual" : "Making a simpler version"}
        </p>
        <p className="text-sm text-ink-soft">Same idea, smaller steps.</p>
        {long && (
          <button
            type="button"
            autoFocus
            onClick={onKeepWatching}
            className="mt-1 h-11 rounded-12 bg-primary px-6 font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Keep watching at this level
          </button>
        )}
      </div>
    </div>
  );
}
