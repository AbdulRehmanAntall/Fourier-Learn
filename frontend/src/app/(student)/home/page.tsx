import type { Metadata } from "next";

import { AppHeader } from "@/components/ds/AppHeader";
import { FormulaField } from "@/components/ds/FormulaField";
import { GraphPaper } from "@/components/ds/GraphPaper";
import { AskQuestion } from "@/features/home/AskQuestion";
import { ContinueLearning } from "@/features/home/ContinueLearning";
import { Greeting } from "@/features/home/Greeting";
import { NeedsAttention } from "@/features/home/NeedsAttention";

export const metadata: Metadata = { title: "Home · FourierLearn" };

// The signed-in home at /home (PROMPTS.md Prompt 4, from design-reference/03-home-ask.html): ask a
// question, and glance at what to resume and what needs attention. Behind the student guard, which
// also requires the diagnostic to be done first.
export default function HomePage() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden bg-bg text-ink">
      <GraphPaper className="opacity-70" mask="linear-gradient(#000, transparent 55%)" />
      <FormulaField density="subtle" />

      <div className="relative z-10 flex flex-1 flex-col">
        <AppHeader active="learn" />
        <main className="mx-auto w-full max-w-[920px] px-6 pb-10 pt-12 sm:px-8">
          <Greeting />
          <h1 className="mt-1.5 text-[clamp(2rem,5vw,52px)] leading-[1.05] tracking-[-0.03em]">
            What should we{" "}
            <span className="font-display font-normal italic text-primary">picture</span> today?
          </h1>

          <div className="mt-7">
            <AskQuestion />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <ContinueLearning />
            </div>
            <NeedsAttention />
          </div>
        </main>
      </div>
    </div>
  );
}
