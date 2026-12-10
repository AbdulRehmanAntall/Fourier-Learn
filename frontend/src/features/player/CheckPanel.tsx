"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

import { MathText } from "@/components/MathText";
import type { Schemas } from "@/lib/api/client";
import { answerCheck } from "@/lib/api/hooks/player";

import { onOptionArrowKeys, QuizFrame } from "./QuizFrame";

// The quick check after a module (PROMPTS.md Prompt 7, docs/frontend.md §6.8): a dialog over the
// video frame, one question at a time, one tap to answer. Whether the answer is right comes only
// from the server (rule 1). Correct is blue and incorrect is amber (never red/green). The check never
// blocks the lesson: a wrong answer continues, and if the answer can't be sent the panel moves on at
// once while the request is retried in the background. The backend returns no explanation, so there
// is no feedback panel.

const RESULT_MS = 1600;

type Item = Schemas["CheckItem"];
type Result = Schemas["CheckResponseResult"];

export function CheckPanel({
  moduleId,
  items,
  onDone,
}: {
  moduleId: number;
  items: Item[];
  onDone(): void;
}) {
  const [index, setIndex] = useState(0);

  return (
    <QuizFrame labelledBy="check-question">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
          Quick check{items.length > 1 ? ` · ${index + 1} of ${items.length}` : ""}
        </span>
        {items.length > 1 && (
          <span className="flex gap-1" aria-hidden="true">
            {items.map((_, i) => (
              <span
                key={i}
                className={`h-1 w-[22px] rounded-full ${i <= index ? "bg-primary" : "bg-line"}`}
              />
            ))}
          </span>
        )}
      </div>

      <Question
        key={items[index].id}
        moduleId={moduleId}
        item={items[index]}
        onNext={() => (index + 1 < items.length ? setIndex(index + 1) : onDone())}
      />
    </QuizFrame>
  );
}

function Question({ moduleId, item, onNext }: { moduleId: number; item: Item; onNext(): void }) {
  const question = useRef<HTMLHeadingElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [failed, setFailed] = useState(false);
  const next = useEffectEvent(onNext);

  useEffect(() => question.current?.focus(), []);

  useEffect(() => {
    if (!result && !failed) return;
    const timer = setTimeout(() => next(), failed ? 0 : RESULT_MS);
    return () => clearTimeout(timer);
  }, [result, failed]);

  function answer(option: string) {
    setSelected(option);
    answerCheck({ module_id: moduleId, check_id: item.id, selected_option: option }).then(
      setResult,
      () => setFailed(true),
    );
  }

  return (
    <>
      <h2
        id="check-question"
        ref={question}
        tabIndex={-1}
        className="mb-[18px] mt-3 text-[22px] font-semibold leading-[1.35] text-ink outline-none"
      >
        <MathText text={item.question_text} />
      </h2>

      <div
        onKeyDown={onOptionArrowKeys}
        className={`grid gap-2.5 ${item.item_type === "true_false" ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}
      >
        {item.options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={selected !== null}
            onClick={() => answer(option)}
            className={`flex min-h-[52px] items-center justify-center gap-1 rounded-12 border-2 px-3 py-2 font-math text-[20px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${optionStyle(option, selected, result)}`}
          >
            <MathText text={option} />
            {result?.correct_option === option && <span aria-hidden="true"> ✓</span>}
            {result && selected === option && !result.is_correct && <span aria-hidden="true"> ✗</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm font-semibold">
          {result &&
            (result.is_correct ? (
              <span className="text-primary">Correct!</span>
            ) : (
              <span className="text-ink">
                Not quite. The answer is <MathText text={result.correct_option} />.
              </span>
            ))}
        </p>
        {selected !== null && (
          <button
            type="button"
            autoFocus
            onClick={onNext}
            className="h-11 rounded-12 bg-primary px-6 font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Continue
          </button>
        )}
      </div>
    </>
  );
}

function optionStyle(option: string, selected: string | null, result: Result | null) {
  // The correct answer is always highlighted blue once known (even if the student picked another).
  if (result?.correct_option === option) return "border-primary bg-primary-soft text-primary";
  if (selected === option) {
    // A wrong pick is amber; while waiting for the result the pick is blue.
    return result ? "border-help bg-help-soft text-help-text" : "border-primary bg-primary-soft text-primary";
  }
  return selected === null
    ? "border-line-strong text-ink hover:bg-surface-sunken"
    : "border-line-strong text-ink opacity-50";
}
