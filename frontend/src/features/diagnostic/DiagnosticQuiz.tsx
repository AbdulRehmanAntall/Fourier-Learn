"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAnswerDiagnostic, useDiagnostic } from "@/lib/api/hooks/diagnostic";

import { QuestionCard } from "./QuestionCard";

// Drives the diagnostic: fetch the current item, show it, submit the chosen answer, advance to the
// next one, and on completion go to /home (docs/frontend.md §5.3). Resumable, because the API always
// returns where the student left off.
export function DiagnosticQuiz() {
  const { data, isPending, isError, refetch } = useDiagnostic();
  const answer = useAnswerDiagnostic();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  const done = Boolean(data && (data.complete || !data.item));

  useEffect(() => {
    if (done) router.replace("/home");
  }, [done, router]);

  if (isPending) {
    return (
      <div>
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-3 h-8 w-3/4" />
        <div className="mt-6 flex flex-col gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        description="We couldn't load the diagnostic. Please try again."
        onRetry={refetch}
      />
    );
  }

  if (!data.item) {
    return <p className="text-sm text-muted-foreground">You&apos;re all set. Taking you home...</p>;
  }

  const item = data.item;

  function submit() {
    if (!selected) return;
    answer.mutate(
      { check_id: item.id, selected_option: selected },
      {
        onSuccess: (state) => {
          setSelected(null);
          if (state.complete) router.replace("/home");
        },
      },
    );
  }

  return (
    <QuestionCard
      item={item}
      index={data.answered + 1}
      total={data.total}
      selected={selected}
      onSelect={setSelected}
      onNext={submit}
      submitting={answer.isPending}
    />
  );
}
