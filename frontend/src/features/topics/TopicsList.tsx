"use client";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useTopics } from "@/lib/api/hooks/topics";

// The full topics page body: every topic area with its concepts and syllabus codes, from
// GET /api/topics (docs/frontend.md §5.9). Handles loading, error, empty and success.

export function TopicsList() {
  const { data, isPending, isError, refetch } = useTopics();

  if (isPending) {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="p-6">
            <Skeleton className="h-6 w-40" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState description="We couldn't load the topics. Please try again." onRetry={refetch} />
    );
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title="No topics yet"
        description="Topics will appear here once the syllabus has been set up."
      />
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {data.map((area) => (
        <Card key={area.topic_area} className="p-7">
          <h2 className="text-xl font-semibold">{area.topic_area}</h2>
          <ul className="mt-4 space-y-2.5">
            {area.concepts.map((concept) => (
              <li key={concept.id} className="flex items-center justify-between gap-3 text-base">
                <span>{concept.name}</span>
                <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground tabular-nums">
                  {concept.syllabus_code}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
