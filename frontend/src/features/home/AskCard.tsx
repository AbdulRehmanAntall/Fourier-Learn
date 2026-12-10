"use client";

import { useRef, type ChangeEvent, type KeyboardEvent } from "react";

import { MAX_QUERY } from "./validation";

// The large ask box on the signed-in home (PROMPTS.md Prompt 4, from design-reference/03-home-ask.html):
// a textarea, a row of maths-symbol buttons that insert at the cursor, the character counter (the
// existing 300 limit), a Ctrl+Enter hint, and the "Build my lesson" button. Ctrl/Cmd+Enter submits.
// Controlled by AskQuestion, which owns the generate-lesson flow.

const SYMBOLS: { char: string; label: string }[] = [
  { char: "x²", label: "squared" },
  { char: "√", label: "square root" },
  { char: "π", label: "pi" },
  { char: "θ", label: "theta" },
  { char: "∫", label: "integral" },
  { char: "≤", label: "less than or equal to" },
];

export function AskCard({
  value,
  onChange,
  onSubmit,
  submitting,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  submitting: boolean;
  error?: string | null;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function insert(symbol: string) {
    const el = ref.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const next = (value.slice(0, start) + symbol + value.slice(end)).slice(0, MAX_QUERY);
    onChange(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const pos = Math.min(start + symbol.length, next.length);
      el.setSelectionRange(pos, pos);
    });
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      onSubmit();
    }
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="overflow-hidden rounded-[22px] border border-line-strong bg-surface shadow-input"
      >
        <label htmlFor="ask" className="sr-only">
          Your maths question
        </label>
        <textarea
          id="ask"
          ref={ref}
          value={value}
          rows={3}
          maxLength={MAX_QUERY}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          aria-invalid={!!error}
          aria-describedby={error ? "ask-error" : undefined}
          placeholder="How do I find where the curve y = x² − 4x + 3 crosses the x-axis?"
          className="block w-full resize-none border-0 bg-transparent px-6 pb-2 pt-[22px] text-[19px] leading-relaxed text-ink outline-none placeholder:text-ink-soft"
        />
        <div className="flex flex-wrap items-center gap-1.5 px-5 pb-4 pt-3">
          {SYMBOLS.map((s) => (
            <button
              key={s.char}
              type="button"
              onClick={() => insert(s.char)}
              aria-label={`Insert ${s.label}`}
              className="h-[34px] min-w-[34px] rounded-8 border border-line bg-surface-sunken px-2 font-math text-[16px] italic text-ink-2 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {s.char}
            </button>
          ))}
          <span className="ml-auto text-[13px] tabular-nums text-ink-soft">
            {value.length} / {MAX_QUERY}
          </span>
          <span className="ml-2 rounded-[6px] border border-line px-1.5 py-0.5 text-[13px] text-ink-soft">
            Ctrl ↵
          </span>
          <button
            type="submit"
            disabled={submitting}
            className="ml-2 flex h-[46px] items-center gap-2 rounded-[13px] bg-primary px-5 text-[15px] font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-60"
          >
            {submitting ? (
              "Building..."
            ) : (
              <>
                Build my lesson
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
      {error && (
        <p id="ask-error" role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
