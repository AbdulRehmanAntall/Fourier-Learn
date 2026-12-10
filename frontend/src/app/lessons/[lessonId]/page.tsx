import { Suspense } from "react";

import { LessonPlayer } from "@/features/player/LessonPlayer";

// The lesson player (docs/frontend.md §5.5, §6). With Cache Components the lesson id is only
// known at request time, so it is read inside a Suspense boundary.

export default function LessonPage({ params }: PageProps<"/lessons/[lessonId]">) {
  // The player provides its own full-screen chrome (PROMPTS.md Prompt 6), so this page does not wrap
  // it in a constrained container any more.
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6">
          Loading your lesson…
        </p>
      }
    >
      {params.then(({ lessonId }) =>
        /^[1-9]\d*$/.test(lessonId) ? (
          // Key by id so switching lessons remounts the player (stops the old video, fresh state).
          <LessonPlayer key={lessonId} lessonId={Number(lessonId)} />
        ) : (
          <p role="alert" className="p-6">
            This lesson doesn&apos;t exist.
          </p>
        ),
      )}
    </Suspense>
  );
}
