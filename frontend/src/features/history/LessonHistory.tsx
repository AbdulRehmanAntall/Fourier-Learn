"use client";

import Link from "next/link";

import { LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useLessons } from "@/lib/api/hooks/lessons";
import { formatDate } from "@/lib/format";

const STATUS_LABEL: Record<string, string> = {
  in_progress: "In progress",
  completed: "Completed",
  abandoned: "Abandoned",
};

// All lessons, newest first, with date, status and module count (docs/frontend.md §5.7). In-progress
// lessons resume in the player; the empty state points back to /home.
export function LessonHistory() {
  const { data, isPending, isError, refetch } = useLessons();

  if (isPending) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        description="We couldn't load your lessons. Please try again."
        onRetry={refetch}
      />
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title="No lessons yet"
        description="Ask your first question to start learning."
        action={<LinkButton href="/home">Ask a question</LinkButton>}
      />
    );
  }

  return (
    <ul className="space-y-2">
      {data.map((lesson) => (
        <li key={lesson.id}>
          <Card className="flex items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-medium">{lesson.title}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(lesson.started_at)} · {STATUS_LABEL[lesson.status] ?? lesson.status} ·{" "}
                {lesson.modules_completed}/{lesson.modules_total} modules
              </p>
            </div>
            {lesson.status === "in_progress" ? (
              <Link
                href={`/lessons/${lesson.id}`}
                className="shrink-0 rounded text-sm font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Resume
              </Link>
            ) : (
              <span className="shrink-0 text-sm text-muted-foreground">
                {STATUS_LABEL[lesson.status] ?? lesson.status}
              </span>
            )}
          </Card>
        </li>
      ))}
    </ul>
  );
}
