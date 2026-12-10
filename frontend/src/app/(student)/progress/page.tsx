import type { Metadata } from "next";

import { AppHeader } from "@/components/ds/AppHeader";
import { ProgressView } from "@/features/progress/ProgressView";

export const metadata: Metadata = { title: "Progress · FourierLearn" };

// The progress screen at /progress (PROMPTS.md Prompt 8, from design-reference/07-progress.html),
// behind the student guard.
export default function ProgressPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      <AppHeader active="progress" />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-10 sm:px-8 sm:py-11">
        <ProgressView />
      </main>
    </div>
  );
}
