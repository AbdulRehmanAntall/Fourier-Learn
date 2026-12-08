"use client";

import { useState } from "react";

import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  useCheckQuestions,
  useDeleteCheckQuestion,
  type CheckQuestion,
} from "@/lib/api/hooks/admin";

import { CheckQuestionForm } from "./CheckQuestionForm";
import { ConceptSelect } from "./ConceptSelect";
import { ConfirmDialog } from "./ConfirmDialog";
import { Pagination } from "./Pagination";
import { useConceptName } from "./useConceptName";

// The check questions admin: filter by concept, a paged table, create/edit/delete (docs/frontend.md
// §5.10).
export function CheckQuestionsManager() {
  const [page, setPage] = useState(1);
  const [conceptId, setConceptId] = useState<number | null>(null);
  const [editing, setEditing] = useState<CheckQuestion | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<CheckQuestion | null>(null);
  const { data, isPending, isError, refetch } = useCheckQuestions(page, conceptId);
  const del = useDeleteCheckQuestion();
  const conceptName = useConceptName();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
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
          New question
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
        {isError && <ErrorState description="We couldn't load the questions." onRetry={refetch} />}
        {data && data.items.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No questions yet.</p>
        )}
        {data && data.items.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Question</th>
                    <th className="py-2 pr-4 font-medium">Type</th>
                    <th className="py-2 pr-4 font-medium">Concept</th>
                    <th className="py-2 pr-4 font-medium">Correct</th>
                    <th className="py-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((q) => (
                    <tr key={q.id} className="border-b border-border align-top">
                      <td className="py-3 pr-4">
                        <MathText text={q.question_text} />
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {q.item_type === "true_false" ? "True / False" : "Multiple choice"}
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {conceptName(q.concept_id)}
                      </td>
                      <td className="py-3 pr-4">
                        <MathText text={q.correct_option} />
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <Button variant="secondary" onClick={() => setEditing(q)}>
                            Edit
                          </Button>
                          <Button variant="ghost" onClick={() => setDeleting(q)}>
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

      {creating && <CheckQuestionForm onClose={() => setCreating(false)} />}
      {editing && <CheckQuestionForm initial={editing} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmDialog
          title="Delete question"
          message="Delete this check question?"
          confirmLabel="Delete"
          pending={del.isPending}
          onCancel={() => setDeleting(null)}
          onConfirm={() => del.mutate(deleting.id, { onSuccess: () => setDeleting(null) })}
        />
      )}
    </div>
  );
}
