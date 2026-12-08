"use client";

import Link from "next/link";
import { useState } from "react";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useRenderJobs, type RenderJobStatus } from "@/lib/api/hooks/admin";
import { levelLabel } from "@/lib/contracts";
import { formatDate } from "@/lib/format";

import { Pagination } from "./Pagination";

const STATUSES: (RenderJobStatus | "")[] = ["", "queued", "rendering", "ready", "failed"];

// The render jobs list: filter by status, a server-paged table, rows link to the detail
// (docs/frontend.md §5.10).
export function RenderJobsTable() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<RenderJobStatus | "">("");
  const { data, isPending, isError, refetch } = useRenderJobs(page, status);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s || "all"}
            type="button"
            onClick={() => {
              setStatus(s);
              setPage(1);
            }}
            className={`min-h-9 rounded-lg px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              status === s
                ? "bg-accent-muted font-medium text-accent"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            {s === "" ? "All" : s}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {isPending && (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}

        {isError && (
          <ErrorState
            description="We couldn't load render jobs. Please try again."
            onRetry={refetch}
          />
        )}

        {data && data.items.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No render jobs.</p>
        )}

        {data && data.items.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Job</th>
                    <th className="py-2 pr-4 font-medium">Lesson</th>
                    <th className="py-2 pr-4 font-medium">Module</th>
                    <th className="py-2 pr-4 font-medium">Level</th>
                    <th className="py-2 pr-4 font-medium">Priority</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 pr-4 font-medium">Attempts</th>
                    <th className="py-2 pr-4 font-medium">Duration</th>
                    <th className="py-2 font-medium">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((j) => (
                    <tr key={j.id} className="border-b border-border">
                      <td className="py-3 pr-4">
                        <Link
                          href={`/admin/render-jobs/${j.id}`}
                          className="font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          #{j.id}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{j.lesson_id}</td>
                      <td className="py-3 pr-4 tabular-nums">{j.module_id}</td>
                      <td className="py-3 pr-4">{levelLabel(j.level)}</td>
                      <td className="py-3 pr-4 tabular-nums">{j.priority}</td>
                      <td className="py-3 pr-4">{j.status}</td>
                      <td className="py-3 pr-4 tabular-nums">{j.attempts}</td>
                      <td className="py-3 pr-4 tabular-nums">
                        {j.duration_s === null ? "-" : `${j.duration_s.toFixed(1)}s`}
                      </td>
                      <td className="py-3">{formatDate(j.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination
              page={data.page}
              pageCount={Math.ceil(data.total / data.page_size)}
              onPage={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
