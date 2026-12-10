"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Chip } from "@/components/ds/Chip";
import type { Schemas } from "@/lib/api/client";
import { useCreateLesson, type OutOfScope } from "@/lib/api/hooks/lessons";
import { takePendingQuestion } from "@/lib/pendingQuestion";

import { AskCard } from "./AskCard";
import { OutOfScopeResult } from "./OutOfScopeResult";
import { validateQuery } from "./validation";

// The ask-a-question flow (PROMPTS.md Prompt 4): validate, send, then either open the created lesson
// in the player or show the out-of-scope reply (docs/frontend.md §5.4). The backend decides scope; we
// only react. The UI is the redesigned AskCard plus "Try" suggestion chips.

const SUGGESTIONS = [
  "Why is the gradient of a curve always changing?",
  "Explain SOH CAH TOA",
  "Area under a curve",
];

export function AskQuestion() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [outOfScope, setOutOfScope] = useState<OutOfScope | null>(null);
  const create = useCreateLesson();
  const router = useRouter();

  function handleResult(result: Awaited<ReturnType<typeof create.mutateAsync>>) {
    if (result.status === "created") {
      router.push(`/lessons/${(result as Schemas["LessonCreated"]).lesson_id}`);
    } else {
      setOutOfScope(result as OutOfScope);
    }
  }

  function submit() {
    const found = validateQuery(query);
    setError(found);
    if (found) return;
    setOutOfScope(null);
    create.mutate(query.trim(), {
      onSuccess: handleResult,
      onError: () => setError("Something went wrong. Please try again."),
    });
  }

  // A question a logged-out visitor asked on the landing page is parked in sessionStorage and picked
  // up here after sign up / log in, so the lesson generates without asking twice (PROMPTS.md Prompt 2).
  useEffect(() => {
    const pending = takePendingQuestion();
    if (!pending) return;
    create.mutate(pending.trim(), {
      onSuccess: handleResult,
      onError: () => setError("Something went wrong. Please try again."),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  function pickConcept(name: string) {
    setQuery(`Explain ${name}`);
    setOutOfScope(null);
  }

  return (
    <div>
      <AskCard
        value={query}
        onChange={(value) => {
          setQuery(value);
          if (error) setError(null);
        }}
        onSubmit={submit}
        submitting={create.isPending}
        error={error}
      />

      <div className="mt-3.5 flex flex-wrap items-center gap-2 text-sm">
        <span className="mr-1 text-ink-soft">Try</span>
        {SUGGESTIONS.map((s) => (
          <Chip
            key={s}
            onClick={() => {
              setQuery(s);
              setError(null);
            }}
          >
            {s}
          </Chip>
        ))}
      </div>

      {outOfScope && (
        <div className="mt-6">
          <OutOfScopeResult result={outOfScope} onPickConcept={pickConcept} />
        </div>
      )}
    </div>
  );
}
