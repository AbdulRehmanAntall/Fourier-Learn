"use client";

import { useEffect } from "react";

import { MathText } from "@/components/MathText";
import type { CheckItem } from "@/lib/api/hooks/diagnostic";

// Screen 2 of the diagnostic (PROMPTS.md onboarding redesign): one question at a time. Options are a
// 2x2 grid of tiles (single column when an answer is long), with a letter badge each, plus a full
// width "I'm not sure yet". No right/wrong feedback: the diagnostic measures, it does not teach. The
// maths keeps the existing KaTeX rendering (MathText) and the surrounding answer text uses --font-math.

// Client-only marker for the "I'm not sure yet" choice. It is deliberately NOT one of the backend's
// options, so it can never be mistaken for a real answer.
export const UNSURE = "__fl_unsure__";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function QuestionScreen({
  item,
  displayIndex,
  selected,
  onSelect,
  onNext,
  onBack,
  canBack,
  isLast,
  submitting,
  readOnly,
}: {
  item: CheckItem;
  displayIndex: number;
  selected: string | null;
  onSelect: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
  canBack: boolean;
  isLast: boolean;
  submitting: boolean;
  readOnly: boolean;
}) {
  const options = item.options;
  const singleColumn = options.some((o) => o.length > 20);
  const nextDisabled = (!readOnly && selected === null) || submitting;

  // Keyboard: A-D (or 1-4) select, N chooses "I'm not sure yet", Enter advances. Disabled while
  // reviewing a previous (already-submitted) question, where only Enter moves forward.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "Enter") {
        if (!nextDisabled) {
          e.preventDefault();
          onNext();
        }
        return;
      }
      if (readOnly) return;

      const key = e.key.toLowerCase();
      const letterIndex = LETTERS.findIndex((l) => l.toLowerCase() === key);
      const digitIndex = /^[1-9]$/.test(e.key) ? Number(e.key) - 1 : -1;
      const index = letterIndex >= 0 ? letterIndex : digitIndex;
      if (index >= 0 && index < options.length) {
        e.preventDefault();
        onSelect(options[index]);
      } else if (key === "n") {
        e.preventDefault();
        onSelect(UNSURE);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [options, readOnly, nextDisabled, onNext, onSelect]);

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-5 py-6">
      <div className="fl-diag-enter w-full max-w-[640px]">
        <h1 className="text-[clamp(24px,5vw,32px)] font-semibold leading-[1.3] text-ink">
          <MathText text={item.question_text} />
        </h1>

        <div
          role="radiogroup"
          aria-label={`Answer options for question ${displayIndex + 1}`}
          className="mt-7"
        >
          <div className={`grid gap-3 ${singleColumn ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}>
            {options.map((option, i) => {
              const isSel = selected === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSel}
                  disabled={readOnly}
                  onClick={() => onSelect(option)}
                  className={`flex h-16 items-center gap-3 rounded-[16px] px-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-default ${
                    isSel
                      ? "border-2 border-primary bg-primary-soft shadow-input"
                      : "border border-line-strong bg-surface enabled:hover:bg-surface-sunken"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[9px] text-sm font-semibold ${
                      isSel ? "bg-primary text-on-primary" : "border border-line-strong text-ink-2"
                    }`}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="min-w-0 font-math text-[22px] text-ink">
                    <MathText text={option} />
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            role="radio"
            aria-checked={selected === UNSURE}
            disabled={readOnly}
            onClick={() => onSelect(UNSURE)}
            className={`mt-3 flex h-[52px] w-full items-center justify-center rounded-[16px] border border-dashed text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-default ${
              selected === UNSURE
                ? "border-primary bg-primary-soft font-medium text-primary-hover"
                : "border-line-strong text-ink-soft enabled:hover:bg-surface-sunken"
            }`}
          >
            I&apos;m not sure yet
          </button>
        </div>

        <div className="mt-8 flex items-center gap-4">
          {canBack ? (
            <button
              type="button"
              onClick={onBack}
              className="flex h-12 items-center rounded-12 px-3 text-sm text-ink-soft transition-colors hover:bg-surface-sunken hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              ← Back
            </button>
          ) : (
            <span aria-hidden="true" />
          )}

          <div className="ml-auto flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-[13px] text-ink-soft sm:flex" aria-hidden="true">
              Press <Kbd>A</Kbd>–<Kbd>D</Kbd> then <Kbd>Enter ↵</Kbd>
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={nextDisabled}
              className="flex h-12 items-center gap-2 rounded-12 bg-primary px-6 font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-35"
            >
              {isLast && !readOnly ? "Finish" : "Next"}
              {!(isLast && !readOnly) && <Arrow />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-[6px] border border-line-strong bg-surface px-1.5 py-0.5 font-sans text-[11px] text-ink-2">
      {children}
    </kbd>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
