"use client";

import { useState } from "react";

import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useProgress } from "@/lib/api/hooks/progress";

import { ConfidenceBar } from "./ConfidenceBar";
import { groupByArea } from "./confidence";

// One bar per topic area (the mean of its concepts), expandable to show each concept's bar
// (docs/frontend.md §5.6). Handles loading, error, empty and success.
export function ProgressView() {
  const { data, isPending, isError, refetch } = useProgress();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  if (isPending) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        description="We couldn't load your progress. Please try again."
        onRetry={refetch}
      />
    );
  }

  if (data.concepts.length === 0) {
    return (
      <EmptyState
        title="No progress yet"
        description="Take the diagnostic and a few lessons to build your profile."
      />
    );
  }

  const areas = groupByArea(data.concepts);

  return (
    <div className="space-y-4">
      {areas.map((area) => (
        <div key={area.topic_area} className="rounded-lg border border-border bg-card p-4">
          <button
            type="button"
            onClick={() => setOpen((o) => ({ ...o, [area.topic_area]: !o[area.topic_area] }))}
            aria-expanded={!!open[area.topic_area]}
            className="w-full rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ConfidenceBar label={area.topic_area} score={area.mean} />
          </button>
          {open[area.topic_area] && (
            <div className="mt-4 space-y-3 border-t border-border pt-4">
              {area.concepts.map((concept) => (
                <ConfidenceBar
                  key={concept.concept_id}
                  label={concept.name}
                  score={concept.score}
                  syllabusCode={concept.syllabus_code}
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
