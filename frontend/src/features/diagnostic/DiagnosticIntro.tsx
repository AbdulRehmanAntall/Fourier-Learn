import { Epicycles } from "@/components/ds/Epicycles";
import { FormulaField } from "@/components/ds/FormulaField";
import { GraphPaper } from "@/components/ds/GraphPaper";

// Screen 1 of the diagnostic (PROMPTS.md onboarding redesign): the warm-up intro shown before the
// first question. Faint graph paper and drifting formulas fill the page, masked so the centred card
// stays clear. The question count comes from the real diagnostic data, never hard-coded.

// Keep the middle clear so the card reads cleanly over the grid.
const GRID_MASK = "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 20%, #000 95%)";

export function DiagnosticIntro({
  questionCount,
  onStart,
}: {
  questionCount: number;
  onStart: () => void;
}) {
  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-5 py-6">
      <GraphPaper mask={GRID_MASK} className="opacity-70" />
      <FormulaField density="subtle" />

      <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center rounded-[28px] border border-line bg-surface px-11 pb-9 pt-10 text-center shadow-input">
        <span
          data-theme="dark"
          className="relative flex h-24 w-40 items-center justify-center overflow-hidden rounded-20 bg-ink-panel"
        >
          <Epicycles className="scale-[1.6]" />
        </span>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.08em] text-primary">
          Step 2 of 2 · Almost there
        </p>

        <h1 className="mt-3 text-[clamp(32px,7vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-ink">
          Ready for a quick{" "}
          <span className="font-display font-normal italic text-primary">warm-up?</span>
        </h1>

        <p className="mt-3 max-w-[420px] text-[16px] leading-[1.5] text-ink-soft">
          {questionCount} short questions so your first lesson starts at the right level. It isn&apos;t
          a test, and &ldquo;I&apos;m not sure&rdquo; is a perfectly good answer.
        </p>

        <div className="mt-6 grid w-full grid-cols-3 gap-2 border-y border-line py-4">
          <Stat value={String(questionCount)} label="questions" />
          <Stat value="~2" label="minutes" />
          <Stat value="0" label="marks or grades" />
        </div>

        <button
          type="button"
          onClick={onStart}
          className="mt-7 flex h-[52px] w-full items-center justify-center gap-2 rounded-12 bg-primary font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Let&apos;s start
          <Arrow />
        </button>

        <p className="mt-3 text-xs text-ink-soft">
          Your answers are only used to adapt your lessons.
        </p>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display text-[30px] leading-none text-ink">{value}</span>
      <span className="mt-1 text-xs text-ink-soft">{label}</span>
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
