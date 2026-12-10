import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { DiagnosticQuiz } from "@/features/diagnostic/DiagnosticQuiz";

export const metadata: Metadata = { title: "Diagnostic · FourierLearn" };

// The onboarding diagnostic at /diagnostic, behind the student guard (docs/frontend.md §5.3). Renders
// the shared Header itself now that the student layout no longer does.
export default function DiagnosticPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-xl px-6 py-16">
          <DiagnosticQuiz />
        </div>
      </main>
    </>
  );
}
