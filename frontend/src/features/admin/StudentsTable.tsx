"use client";

import Link from "next/link";
import { useState } from "react";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStudents } from "@/lib/api/hooks/admin";
import { formatDate } from "@/lib/format";

import { Pagination } from "./Pagination";
import { SearchInput } from "./SearchInput";

// The students list: search by name or email, a server-paged table (20 per page), each row links to
// the student detail (docs/frontend.md §5.10).
export function StudentsTable() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isPending, isError, refetch } = useStudents(page, search);

  function applySearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <div>
      <SearchInput value={search} onSearch={applySearch} placeholder="Search name or email" />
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
            description="We couldn't load students. Please try again."
            onRetry={refetch}
          />
        )}

        {data && data.items.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No students found.</p>
        )}

        {data && data.items.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Name</th>
                    <th className="py-2 pr-4 font-medium">Email</th>
                    <th className="py-2 pr-4 font-medium">Joined</th>
                    <th className="py-2 pr-4 font-medium">Last active</th>
                    <th className="py-2 pr-4 font-medium">Lessons</th>
                    <th className="py-2 pr-4 font-medium">Diagnostic</th>
                    <th className="py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((s) => (
                    <tr key={s.id} className="border-b border-border">
                      <td className="py-3 pr-4">
                        <Link
                          href={`/admin/students/${s.id}`}
                          className="font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {s.name}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">{s.email}</td>
                      <td className="py-3 pr-4">{formatDate(s.created_at)}</td>
                      <td className="py-3 pr-4">
                        {s.last_active_at ? formatDate(s.last_active_at) : "never"}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{s.lessons}</td>
                      <td className="py-3 pr-4">{s.diagnostic_complete ? "Done" : "No"}</td>
                      <td className="py-3">{s.disabled ? "Disabled" : "Active"}</td>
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
