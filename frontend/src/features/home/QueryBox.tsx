import type { ChangeEvent, FormEvent } from "react";

import { Button } from "@/components/ui/Button";

import { MAX_QUERY } from "./validation";

// Three suggested prompts. Clicking one fills the box but does not submit (docs/frontend.md §5.4).
const EXAMPLES = [
  "How do I find the gradient of a line?",
  "Explain the quadratic formula.",
  "How do I solve simultaneous equations?",
];

export function QueryBox({
  value,
  onChange,
  onSubmit,
  onExample,
  submitting,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onExample: (value: string) => void;
  submitting: boolean;
  error?: string | null;
}) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="query" className="sr-only">
        Your question
      </label>
      <textarea
        id="query"
        value={value}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        maxLength={MAX_QUERY}
        rows={3}
        placeholder="Ask a maths question in your own words..."
        aria-invalid={!!error}
        aria-describedby={error ? "query-error" : undefined}
        className="w-full resize-none rounded-lg border border-border bg-card p-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-accent aria-invalid:border-danger"
      />

      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-muted-foreground tabular-nums">
          {value.length}/{MAX_QUERY}
        </span>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Generating..." : "Generate lesson"}
        </Button>
      </div>

      {error && (
        <p id="query-error" role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">Try:</span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => onExample(example)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {example}
          </button>
        ))}
      </div>
    </form>
  );
}
