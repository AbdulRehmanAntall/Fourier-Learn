import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { ProgressView } from "@/features/progress/ProgressView";

export const metadata: Metadata = { title: "Progress · FourierLearn" };

// Per-concept confidence at /progress, behind the student guard (docs/frontend.md §5.6). Renders the
// shared Header itself now that the student layout no longer does; the Prompt 8 redesign replaces it.
export default function ProgressPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-2xl px-6 py-16">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Per-concept confidence</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Confidence is estimated from your diagnostic, viewing behaviour, and quick checks.
          </p>
          <div className="mt-8">
            <ProgressView />
          </div>
        </div>
      </main>
    </>
  );
}
