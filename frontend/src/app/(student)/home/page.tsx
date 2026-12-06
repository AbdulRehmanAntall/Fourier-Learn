import type { Metadata } from "next";

import { AskQuestion } from "@/features/home/AskQuestion";
import { RecentLessons } from "@/features/home/RecentLessons";

export const metadata: Metadata = { title: "Home · FourierLearn" };

// The student home at /home: ask a question, and see recent lessons (docs/frontend.md §5.4). Behind
// the student guard, which also requires the diagnostic to be done first.
export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        What would you like to learn?
      </h1>
      <p className="mt-3 text-muted-foreground">
        Ask a maths question in your own words and get a short, narrated lesson.
      </p>
      <div className="mt-8">
        <AskQuestion />
      </div>
      <RecentLessons />
    </div>
  );
}
