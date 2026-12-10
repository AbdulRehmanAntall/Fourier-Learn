import type { KeyboardEvent, ReactNode } from "react";

// A dialog over the (dimmed, blurred) video frame (PROMPTS.md Prompt 7, from
// design-reference/06-quick-check-light.html). Used by the quick check and the branch choice. The
// backdrop is a generic blurred sketch, not the real paused video: the state machine does not carry
// the playback into the check/branch states, so a dimmed frame stands in for it (see the summary).
export function QuizFrame({ labelledBy, children }: { labelledBy: string; children: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center lg:[container-type:size]">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-video-bg shadow-[0_0_0_1px_var(--border),0_30px_70px_-35px_rgba(11,21,51,0.45)] lg:w-[min(100cqw,calc(100cqh*16/9))]">
        <svg
          viewBox="0 0 1600 900"
          className="absolute inset-0 h-full w-full opacity-[0.35] blur-[2px]"
          aria-hidden="true"
        >
          <line x1="260" y1="720" x2="1240" y2="720" stroke="#8C96B0" strokeWidth="2" />
          <line x1="380" y1="200" x2="380" y2="800" stroke="#8C96B0" strokeWidth="2" />
          <line x1="320" y1="780" x2="930" y2="170" stroke="#58C4DD" strokeWidth="5" />
        </svg>
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          className="absolute inset-0 grid place-items-center overflow-auto p-5 sm:p-6"
        >
          <div className="w-[min(640px,100%)] rounded-24 bg-surface p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:p-7">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Move focus between option buttons with the arrow keys (PROMPTS.md Prompt 7). Enter already
 * selects, because the options are real buttons. Attach to the options container's onKeyDown. */
export function onOptionArrowKeys(e: KeyboardEvent<HTMLElement>) {
  if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return;
  const buttons = Array.from(
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])"),
  );
  const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
  if (i < 0) return;
  e.preventDefault();
  const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
  buttons[(i + (forward ? 1 : buttons.length - 1)) % buttons.length]?.focus();
}
