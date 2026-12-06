"use client";

import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useLessons } from "@/lib/api/hooks/lessons";

// The last five lessons (docs/frontend.md §5.4). In-progress shows Resume, completed shows the word
// "Completed". Handles loading, error, empty and success.
export function RecentLessons() {
  const { data, isPending, isError, refetch } = useLessons();

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">Recent lessons</h2>
        <Link
          href="/lessons"
          className="rounded text-sm font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          See all
        </Link>
      </div>

      <div className="mt-4">
        {isPending && (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        )}

        {isError && (
          <ErrorState
            description="We couldn't load your lessons. Please try again."
            onRetry={refetch}
          />
        )}

        {data && data.length === 0 && (
          <EmptyState
            title="No lessons yet"
            description="Ask your first question above to start one."
          />
        )}

        {data && data.length > 0 && (
          <ul className="space-y-2">
            {data.slice(0, 5).map((lesson) => (
              <li key={lesson.id}>
                <Card className="flex items-center justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{lesson.title}</p>
                    <p className="text-xs text-muted-foreground">{lesson.modules_total} modules</p>
                  </div>
                  {lesson.status === "completed" ? (
                    <span className="shrink-0 text-sm text-muted-foreground">Completed</span>
                  ) : (
                    <Link
                      href={`/lessons/${lesson.id}`}
                      className="shrink-0 rounded text-sm font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Resume
                    </Link>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
