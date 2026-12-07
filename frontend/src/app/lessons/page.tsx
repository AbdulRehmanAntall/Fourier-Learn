import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { LessonHistory } from "@/features/history/LessonHistory";
import { RequireAuth } from "@/features/auth/RequireAuth";

export const metadata: Metadata = { title: "Your lessons · FourierLearn" };

// Lesson history at /lessons. This lives at the root (not in the (student) group) so it sits beside
// Lane C's player route /lessons/[lessonId] without a segment clash, so it brings its own guard and
// header (docs/frontend.md §5.7).
export default function LessonsHistoryPage() {
  return (
    <RequireAuth requireDiagnostic>
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-2xl px-6 py-16">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your lessons</h1>
          <div className="mt-8">
            <LessonHistory />
          </div>
        </div>
      </main>
    </RequireAuth>
  );
}
