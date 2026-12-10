// "Adapts to you" (PROMPTS.md Prompt 2, from design-reference/01-landing.html): copy on the left and
// three stacked explanation-level cards on the right, with Level 1 highlighted after "I'm lost". The
// cards overlap on desktop and stack in normal flow on small screens. The id lets the header link
// scroll here.

const TAGS = ["Three explanation levels", "Concept definitions on tap", "Per-concept confidence"];

export function AdaptsToYou() {
  return (
    <section id="adapts-to-you" className="scroll-mt-20 bg-bg px-8 py-24">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-16">
        <div className="min-w-0 flex-1 basis-[400px]">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">
            Adapts to you
          </p>
          <h2 className="mb-5 mt-3 text-[clamp(2rem,5vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink">
            Lost? One tap and it{" "}
            <span className="font-display font-normal italic">slows down.</span>
          </h2>
          <p className="text-[17px] leading-[1.65] text-ink-soft">
            Press I&apos;m lost at any moment and the same idea is rebuilt more simply, with smaller
            steps and plainer words. Every answer and replay quietly updates how confident you are
            in each concept.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-pill border border-line bg-surface px-3.5 py-2 text-sm text-ink-2"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative min-w-0 flex-1 basis-[440px] space-y-4 md:h-[360px] md:space-y-0">
          <div className="rounded-18 border border-line bg-surface px-5 py-5 opacity-60 md:absolute md:left-0 md:right-[60px] md:top-0">
            <div className="text-xs font-semibold text-ink-soft">LEVEL 3</div>
            <div className="mt-2 font-math text-xl italic text-ink">
              m = Δy ⁄ Δx = (8 − 2)/(4 − 1)
            </div>
          </div>

          <div className="rounded-18 border border-line bg-surface px-5 py-5 opacity-90 md:absolute md:left-[30px] md:right-[30px] md:top-[80px]">
            <div className="text-xs font-semibold text-ink-soft">LEVEL 2</div>
            <div className="mt-2 text-[17px] text-ink">
              The gradient is the rise divided by the run: 6 over 3, which is 2.
            </div>
          </div>

          <div className="rounded-18 border-2 border-primary bg-surface p-5 shadow-[0_24px_50px_-24px_rgba(37,71,244,0.45)] md:absolute md:left-[60px] md:right-0 md:top-[170px]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-primary-hover">LEVEL 1 · SIMPLER</span>
              <span className="rounded-pill bg-help px-2.5 py-1 text-xs font-semibold text-on-help">
                after I&apos;m lost
              </span>
            </div>
            <div className="mt-2.5 text-[17px] leading-[1.55] text-ink">
              Walk 3 steps to the right. Now climb 6 steps up. You climbed 2 steps for every 1 step
              across, so the gradient is 2.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
