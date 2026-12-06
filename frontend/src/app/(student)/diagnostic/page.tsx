import type { Metadata } from "next";

import { DiagnosticQuiz } from "@/features/diagnostic/DiagnosticQuiz";

export const metadata: Metadata = { title: "Diagnostic · FourierLearn" };

// The onboarding diagnostic at /diagnostic, behind the student guard (docs/frontend.md §5.3).
export default function DiagnosticPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-6 py-16">
      <DiagnosticQuiz />
    </div>
  );
}
