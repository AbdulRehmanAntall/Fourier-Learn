"use client";

import { useState, type FormEvent } from "react";

import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { ApiError } from "@/lib/api/client";
import { useCreateGlossary, useUpdateGlossary, type GlossaryEntry } from "@/lib/api/hooks/admin";

import { ConceptSelect } from "./ConceptSelect";
import { Modal } from "./Modal";
import { validateGlossary, type FieldErrors } from "./formValidation";

// Create or edit a glossary term. The definition previews with KaTeX (docs/frontend.md §5.10).
export function GlossaryForm({
  initial,
  onClose,
}: {
  initial?: GlossaryEntry;
  onClose: () => void;
}) {
  const [f, setF] = useState({
    concept_id: initial?.concept_id ?? null,
    term: initial?.term ?? "",
    definition: initial?.definition ?? "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const create = useCreateGlossary();
  const update = useUpdateGlossary();
  const pending = create.isPending || update.isPending;

  function submit(e: FormEvent) {
    e.preventDefault();
    const found = validateGlossary(f);
    setErrors(found);
    if (Object.keys(found).length) return;
    const body = {
      concept_id: f.concept_id!,
      term: f.term.trim(),
      definition: f.definition.trim(),
    };
    const opts = {
      onSuccess: onClose,
      onError: (err: unknown) =>
        setErrors({ form: err instanceof ApiError ? err.message : "Something went wrong." }),
    };
    if (initial) update.mutate({ id: initial.id, body }, opts);
    else create.mutate(body, opts);
  }

  return (
    <Modal title={initial ? "Edit term" : "New term"} onClose={onClose}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Field id="concept" label="Concept" error={errors.concept_id}>
          <ConceptSelect value={f.concept_id} onChange={(id) => setF({ ...f, concept_id: id })} />
        </Field>
        <Field id="term" label="Term" error={errors.term}>
          <Input
            id="term"
            value={f.term}
            maxLength={60}
            onChange={(e) => setF({ ...f, term: e.target.value })}
          />
        </Field>
        <Field id="definition" label="Definition (may use $math$)" error={errors.definition}>
          <textarea
            id="definition"
            value={f.definition}
            rows={3}
            maxLength={2000}
            onChange={(e) => setF({ ...f, definition: e.target.value })}
            className="w-full rounded-lg border border-border bg-card p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </Field>
        {f.definition.trim() && (
          <div className="rounded-lg border border-border bg-muted p-3 text-sm">
            <p className="mb-1 text-xs text-muted-foreground">Preview</p>
            <MathText text={f.definition} />
          </div>
        )}
        {errors.form && (
          <p role="alert" className="text-sm text-danger">
            {errors.form}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
