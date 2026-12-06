"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { Schemas } from "@/lib/api/client";
import { useCreateLesson, type OutOfScope } from "@/lib/api/hooks/lessons";

import { OutOfScopeResult } from "./OutOfScopeResult";
import { QueryBox } from "./QueryBox";
import { validateQuery } from "./validation";

// The ask-a-question flow: validate, send, then either open the created lesson in the player or show
// the out-of-scope reply (docs/frontend.md §5.4). The backend decides scope; we only react.
export function AskQuestion() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [outOfScope, setOutOfScope] = useState<OutOfScope | null>(null);
  const create = useCreateLesson();
  const router = useRouter();

  function submit() {
    const found = validateQuery(query);
    setError(found);
    if (found) return;
    setOutOfScope(null);
    create.mutate(query.trim(), {
      onSuccess: (result) => {
        if (result.status === "created") {
          router.push(`/lessons/${(result as Schemas["LessonCreated"]).lesson_id}`);
        } else {
          setOutOfScope(result as OutOfScope);
        }
      },
      onError: () => setError("Something went wrong. Please try again."),
    });
  }

  function pickConcept(name: string) {
    setQuery(`Explain ${name}`);
    setOutOfScope(null);
  }

  return (
    <div>
      <QueryBox
        value={query}
        onChange={(value) => {
          setQuery(value);
          if (error) setError(null);
        }}
        onSubmit={submit}
        onExample={(value) => {
          setQuery(value);
          setOutOfScope(null);
        }}
        submitting={create.isPending}
        error={error}
      />
      {outOfScope && <OutOfScopeResult result={outOfScope} onPickConcept={pickConcept} />}
    </div>
  );
}
