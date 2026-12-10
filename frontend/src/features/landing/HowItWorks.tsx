// "How it works" (PROMPTS.md Prompt 2, from design-reference/01-landing.html): three cards with
// Instrument Serif italic numerals. The id lets the header's "How it works" link scroll here.

const STEPS = [
  {
    numeral: "i.",
    title: "Ask in your own words",
    body: "No syllabus codes or keywords. Type it the way you would ask a teacher, typos and all.",
  },
  {
    numeral: "ii.",
    title: "Watch it come alive",
    body: "Short animated modules with narration, built for your question and your level.",
  },
  {
    numeral: "iii.",
    title: "Check, then choose",
    body: "A quick question after each module, then pick more theory, a worked example, or the next step.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-t border-line bg-surface px-8 py-24">
      <div className="mx-auto max-w-[1120px]">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">
          How it works
        </p>
        <h2 className="mt-3 max-w-[640px] text-[clamp(2rem,5vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink">
          From a question to a lesson in{" "}
          <span className="font-display font-normal italic">under a minute.</span>
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.numeral} className="rounded-20 border border-line bg-bg p-7">
              <div className="font-display text-[56px] leading-none italic text-primary">
                {step.numeral}
              </div>
              <h3 className="mt-6 text-[22px] text-ink">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
