"use client";

import { Card } from "@/components/ui/Card";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useRenderJob } from "@/lib/api/hooks/admin";
import { levelLabel } from "@/lib/contracts";
import { formatDate } from "@/lib/format";

// A render job's details, plus its error and log (docs/frontend.md §5.10: a failed job opens its
// error and log).
export function RenderJobDetailView({ id }: { id: number }) {
  const { data: job, isPending, isError, refetch } = useRenderJob(id);

  if (isPending) return <Skeleton className="h-48 w-full max-w-lg" />;
  if (isError) return <ErrorState description="We couldn't load this job." onRetry={refetch} />;

  const rows: [string, string][] = [
    ["Lesson", String(job.lesson_id)],
    ["Module", String(job.module_id)],
    ["Level", levelLabel(job.level)],
    ["Priority", String(job.priority)],
    ["Status", job.status],
    ["Attempts", String(job.attempts)],
    ["Created", formatDate(job.created_at)],
    ["Finished", job.finished_at ? formatDate(job.finished_at) : "-"],
    ["Duration", job.duration_s === null ? "-" : `${job.duration_s.toFixed(1)}s`],
  ];

  return (
    <div className="space-y-6">
      <Card className="max-w-lg p-6">
        <dl className="space-y-3 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {job.error && (
        <div>
          <h2 className="text-sm font-semibold text-danger">Error</h2>
          <p className="mt-2 text-sm text-danger">{job.error}</p>
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold">Log</h2>
        <pre className="mt-2 max-h-96 overflow-auto rounded-lg border border-border bg-muted p-4 text-xs whitespace-pre-wrap">
          {job.log || "(empty)"}
        </pre>
      </div>
    </div>
  );
}
