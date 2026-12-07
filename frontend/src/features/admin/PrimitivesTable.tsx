"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAdminPrimitives, useUpdatePrimitive, type PrimitiveAdmin } from "@/lib/api/hooks/admin";

import { Pagination } from "./Pagination";

const PER_PAGE = 20;

// A table of primitives with an enable/retire toggle and a per-row description edit (docs/frontend.md
// §5.10). Paginated 20 per page, like the other admin tables.
export function PrimitivesTable() {
  const { data, isPending, isError, refetch } = useAdminPrimitives();
  const update = useUpdatePrimitive();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [page, setPage] = useState(1);

  if (isPending) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }
  if (isError) {
    return (
      <ErrorState
        description="We couldn't load the primitives. Please try again."
        onRetry={refetch}
      />
    );
  }

  function startEdit(primitive: PrimitiveAdmin) {
    setEditing(primitive.id);
    setDraft(primitive.description);
  }
  function saveEdit(id: string) {
    update.mutate({ id, body: { description: draft } }, { onSuccess: () => setEditing(null) });
  }
  function toggleStatus(primitive: PrimitiveAdmin) {
    update.mutate({
      id: primitive.id,
      body: { status: primitive.status === "enabled" ? "retired" : "enabled" },
    });
  }

  const pageCount = Math.ceil(data.length / PER_PAGE);
  const rows = data.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-2 pr-4 font-medium">Topic</th>
              <th className="py-2 pr-4 font-medium">Version</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-4 font-medium">Description</th>
              <th className="py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((primitive) => (
              <tr key={primitive.id} className="border-b border-border align-top">
                <td className="py-3 pr-4">{primitive.topic}</td>
                <td className="py-3 pr-4 tabular-nums">{primitive.version}</td>
                <td className="py-3 pr-4">
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs ${
                      primitive.status === "enabled"
                        ? "bg-accent-muted text-accent"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {primitive.status}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  {editing === primitive.id ? (
                    <textarea
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      maxLength={500}
                      rows={2}
                      className="w-full rounded-lg border border-border bg-card p-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    />
                  ) : (
                    <span className="text-muted-foreground">{primitive.description}</span>
                  )}
                </td>
                <td className="py-3">
                  <div className="flex gap-2">
                    {editing === primitive.id ? (
                      <>
                        <Button onClick={() => saveEdit(primitive.id)} disabled={update.isPending}>
                          Save
                        </Button>
                        <Button variant="ghost" onClick={() => setEditing(null)}>
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="secondary" onClick={() => startEdit(primitive)}>
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => toggleStatus(primitive)}
                          disabled={update.isPending}
                        >
                          {primitive.status === "enabled" ? "Retire" : "Enable"}
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} pageCount={pageCount} onPage={setPage} />
    </div>
  );
}
