// Screen 3 of the diagnostic (PROMPTS.md onboarding redesign): the "all set" confirmation. A check
// mark draws itself, then a warm line. The per-concept starting-level card is intentionally absent:
// the diagnostic completion response carries no per-concept levels or confidence (see the summary
// TODO), so there is nothing real to list.
//
// The button goes to /home either way. When the student arrived with a question they typed on the
// landing page (parked in sessionStorage), /home picks it up and generates it, so the label says
// "Build my lesson"; otherwise it invites the first question.
export function DiagnosticDone({
  firstName,
  buildMode,
  onContinue,
  continuing,
}: {
  firstName: string;
  buildMode: boolean;
  onContinue: () => void;
  continuing: boolean;
}) {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-5 py-6">
      <div className="flex w-full max-w-[460px] flex-col items-center text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-primary">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              className="fl-check-draw"
              d="M5 12l5 5 9-10"
              stroke="var(--on-primary)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <h1 className="mt-6 text-[clamp(30px,6vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
          You&apos;re <span className="font-display font-normal italic text-primary">all set,</span>{" "}
          {firstName}.
        </h1>

        <p className="mt-3 text-[16px] leading-[1.5] text-ink-soft">
          Here&apos;s where your lessons will start. They&apos;ll keep adjusting as you watch and
          answer.
        </p>

        <button
          type="button"
          onClick={onContinue}
          disabled={continuing}
          className="mt-8 flex h-[52px] w-full items-center justify-center gap-2 rounded-12 bg-primary font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-60"
        >
          {continuing ? "One moment…" : buildMode ? "Build my lesson" : "Ask your first question"}
          <Arrow />
        </button>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
