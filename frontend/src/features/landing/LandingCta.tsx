import Link from "next/link";

// The dark call-to-action band (PROMPTS.md Prompt 2, from design-reference/01-landing.html). Like the
// hero preview it forces the dark tokens so it stays navy in both page themes. The white button uses
// --on-primary (white) and --ink-panel (navy), which are the same in both themes.

export function LandingCta() {
  return (
    <section className="bg-surface px-8 pb-8">
      <div
        data-theme="dark"
        className="relative mx-auto flex max-w-[1176px] flex-wrap items-center justify-between gap-8 overflow-hidden rounded-24 bg-ink-panel px-8 py-16 sm:px-14 sm:py-[72px]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-5 font-math text-[110px] italic text-primary opacity-[0.12]"
        >
          ∑
        </span>
        <div className="relative">
          <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-ink">
            Your first lesson is{" "}
            <span className="font-display font-normal italic text-primary-hover">
              one question away.
            </span>
          </h2>
          <p className="mt-3 text-[17px] text-ink-soft">Free to start. No card needed.</p>
        </div>
        <Link
          href="/register"
          className="relative rounded-14 bg-on-primary px-6 py-4 font-semibold text-ink-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ink-panel"
        >
          Create free account
        </Link>
      </div>
    </section>
  );
}
