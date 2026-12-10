import type { Metadata } from "next";

import { DiagnosticFlow } from "@/features/diagnostic/DiagnosticFlow";

export const metadata: Metadata = { title: "Warm-up · FourierLearn" };

// The onboarding diagnostic at /diagnostic, behind the student guard (docs/frontend.md §5.3). The
// redesign gives it its own focused, full-height chrome (intro, one question at a time, "all set"),
// so it no longer uses the marketing header. DiagnosticFlow owns the whole viewport.
export default function DiagnosticPage() {
  return <DiagnosticFlow />;
}
