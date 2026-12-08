"use client";

import { useState } from "react";

import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useDeleteGlossary, useGlossary, type GlossaryEntry } from "@/lib/api/hooks/admin";

import { ConceptSelect } from "./ConceptSelect";
import { ConfirmDialog } from "./ConfirmDialog";
import { GlossaryForm } from "./GlossaryForm";
import { Pagination } from "./Pagination";
import { SearchInput } from "./SearchInput";
import { useConceptName } from "./useConceptName";

// The glossary admin: search and filter, a paged table, create/edit/delete (docs/frontend.md §5.10).
export function GlossaryManager() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [conceptId, setConceptId] = useState<number | null>(null);
  const [editing, setEditing] = useState<GlossaryEntry | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<GlossaryEntry | null>(null);
  const { data, isPending, isError, refetch } = useGlossary(page, search, conceptId);
  const del = useDeleteGlossary();
  const conceptName = useConceptName();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onSearch={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search term"
        />
        <div className="w-56">
          <ConceptSelect
            value={conceptId}
            onChange={(id) => {
              setConceptId(id);
              setPage(1);
            }}
            allowEmpty
          />
        </div>
        <Button className="ml-auto" onClick={() => setCreating(true)}>
          New term
        </Button>
      </div>

      <div className="mt-4">
        {isPending && (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}
        {isError && <ErrorState description="We couldn't load the glossary." onRetry={refetch} />}
        {data && data.items.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No terms yet.</p>
        )}
        {data && data.items.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Term</th>
                    <th className="py-2 pr-4 font-medium">Concept</th>
                    <th className="py-2 pr-4 font-medium">Definition</th>
                    <th className="py-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((g) => (
                    <tr key={g.id} className="border-b border-border align-top">
                      <td className="py-3 pr-4">
                        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium">
                          {g.term}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {conceptName(g.concept_id)}
                      </td>
                      <td className="py-3 pr-4">
                        <MathText text={g.definition} />
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <Button variant="secondary" onClick={() => setEditing(g)}>
                            Edit
                          </Button>
                          <Button variant="ghost" onClick={() => setDeleting(g)}>
                            Delete
                          </Button>
                        </div>
                      </td>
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

      {creating && <GlossaryForm onClose={() => setCreating(false)} />}
      {editing && <GlossaryForm initial={editing} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmDialog
          title="Delete term"
          message={`Delete the term "${deleting.term}"?`}
          confirmLabel="Delete"
          pending={del.isPending}
          onCancel={() => setDeleting(null)}
          onConfirm={() => del.mutate(deleting.id, { onSuccess: () => setDeleting(null) })}
        />
      )}
    </div>
  );
}
