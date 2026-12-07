"use client";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatCard } from "@/features/admin/StatCard";
import { useAdminSummary } from "@/lib/api/hooks/admin";

// Admin overview counts (docs/frontend.md §5.10). The 7-day render success rate is a fraction 0..1
// or null, shown as a percent.
export default function AdminOverviewPage() {
  const { data, isPending, isError, refetch } = useAdminSummary();

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
      <div className="mt-6">
        {isPending && (
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-full" />
            ))}
          </div>
        )}

        {isError && (
          <ErrorState
            description="We couldn't load the overview. Please try again."
            onRetry={refetch}
          />
        )}

        {data && (
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard label="Students" value={String(data.students)} />
            <StatCard label="Lessons today" value={String(data.lessons_today)} />
            <StatCard label="Failed renders (24h)" value={String(data.renders_failed_24h)} />
            <StatCard
              label="Render success (7d)"
              value={
                data.render_success_rate_7d === null
                  ? "n/a"
                  : `${Math.round(data.render_success_rate_7d * 100)}%`
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
