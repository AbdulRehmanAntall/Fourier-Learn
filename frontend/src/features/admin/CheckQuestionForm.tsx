"use client";

import { useState, type FormEvent } from "react";

import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { ApiError } from "@/lib/api/client";
import {
  useCreateCheckQuestion,
  useUpdateCheckQuestion,
  type CheckQuestion,
} from "@/lib/api/hooks/admin";

import { ConceptSelect } from "./ConceptSelect";
import { Modal } from "./Modal";
import { validateCheckQuestion, type CheckItemType, type FieldErrors } from "./formValidation";

// Create or edit a check question. The type switches the options (2 to 4 for multiple choice, fixed
// True/False otherwise); a radio marks the correct one; the question previews with KaTeX
// (docs/frontend.md §5.10).
export function CheckQuestionForm({
  initial,
  onClose,
}: {
  initial?: CheckQuestion;
  onClose: () => void;
}) {
  const [conceptId, setConceptId] = useState<number | null>(initial?.concept_id ?? null);
  const [type, setType] = useState<CheckItemType>((initial?.item_type as CheckItemType) ?? "mcq");
  const [question, setQuestion] = useState(initial?.question_text ?? "");
  const [options, setOptions] = useState<string[]>(initial?.options ?? ["", ""]);
  const [correct, setCorrect] = useState(initial?.correct_option ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});
  const create = useCreateCheckQuestion();
  const update = useUpdateCheckQuestion();
  const pending = create.isPending || update.isPending;

  const shownOptions = type === "true_false" ? ["True", "False"] : options;

  function changeType(next: CheckItemType) {
    setType(next);
    if (next === "true_false") {
      setOptions(["True", "False"]);
      setCorrect((c) => (c === "True" || c === "False" ? c : ""));
    } else {
      setOptions(["", ""]);
      setCorrect("");
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const fields = {
      concept_id: conceptId,
      item_type: type,
      question_text: question,
      options: shownOptions,
      correct_option: correct,
    };
    const found = validateCheckQuestion(fields);
    setErrors(found);
    if (Object.keys(found).length) return;
    const body = {
      concept_id: conceptId!,
      item_type: type,
      question_text: question.trim(),
      options: shownOptions.map((o) => o.trim()),
      correct_option: correct.trim(),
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
    <Modal title={initial ? "Edit question" : "New question"} onClose={onClose}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <Field id="concept" label="Concept" error={errors.concept_id}>
          <ConceptSelect value={conceptId} onChange={setConceptId} />
        </Field>

        <Field id="type" label="Type">
          <select
            id="type"
            value={type}
            onChange={(e) => changeType(e.target.value as CheckItemType)}
            className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <option value="mcq">Multiple choice</option>
            <option value="true_false">True / False</option>
          </select>
        </Field>

        <Field id="question" label="Question (may use $math$)" error={errors.question_text}>
          <textarea
            id="question"
            value={question}
            rows={2}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full rounded-lg border border-border bg-card p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        </Field>
        {question.trim() && (
          <div className="rounded-lg border border-border bg-muted p-3 text-sm">
            <p className="mb-1 text-xs text-muted-foreground">Preview</p>
            <MathText text={question} />
          </div>
        )}

        <div>
          <p className="text-sm font-medium">Options (pick the correct one)</p>
          {errors.options && <p className="mt-1 text-sm text-danger">{errors.options}</p>}
          <div className="mt-2 space-y-2">
            {shownOptions.map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correct"
                  checked={correct === opt && opt !== ""}
                  onChange={() => setCorrect(opt)}
                  aria-label={`Mark option ${i + 1} correct`}
                />
                {type === "true_false" ? (
                  <span className="text-sm">{opt}</span>
                ) : (
                  <Input
                    value={opt}
                    placeholder={`Option ${i + 1}`}
                    onChange={(e) => {
                      const next = [...options];
                      const was = next[i];
                      next[i] = e.target.value;
                      setOptions(next);
                      if (correct === was) setCorrect(e.target.value);
                    }}
                  />
                )}
                {type === "mcq" && options.length > 2 && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      const removed = options[i];
                      setOptions(options.filter((_, j) => j !== i));
                      if (correct === removed) setCorrect("");
                    }}
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
          </div>
          {type === "mcq" && options.length < 4 && (
            <Button
              type="button"
              variant="secondary"
              className="mt-2"
              onClick={() => setOptions([...options, ""])}
            >
              Add option
            </Button>
          )}
          {errors.correct_option && (
            <p className="mt-2 text-sm text-danger">{errors.correct_option}</p>
          )}
        </div>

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
