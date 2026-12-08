export type GlossaryFields = { concept_id: number | null; term: string; definition: string };
export type CheckItemType = "mcq" | "true_false";
export type CheckQuestionFields = {
  concept_id: number | null;
  item_type: CheckItemType;
  question_text: string;
  options: string[];
  correct_option: string;
};
export type FieldErrors = Record<string, string>;

// Friendly front-end checks for the admin forms (docs/frontend.md §5.10). The backend is the real
// validator (for example it returns 422 when the correct option is not one of the options).

export function validateGlossary(f: GlossaryFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.concept_id) e.concept_id = "Choose a concept.";
  const term = f.term.trim();
  if (term.length < 1 || term.length > 60) e.term = "Term must be 1 to 60 characters.";
  if (f.definition.trim().length < 1) e.definition = "Enter a definition.";
  return e;
}

export function validateCheckQuestion(f: CheckQuestionFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.concept_id) e.concept_id = "Choose a concept.";
  if (f.question_text.trim().length < 1) e.question_text = "Enter the question.";
  const opts = f.options.map((o) => o.trim()).filter((o) => o.length > 0);
  if (f.item_type === "mcq") {
    if (opts.length < 2) e.options = "Add at least two options.";
    else if (opts.length > 4) e.options = "No more than four options.";
    else if (new Set(opts).size !== opts.length) e.options = "Options must be different.";
  }
  if (!f.correct_option || !opts.includes(f.correct_option.trim())) {
    e.correct_option = "Mark which option is correct.";
  }
  return e;
}
