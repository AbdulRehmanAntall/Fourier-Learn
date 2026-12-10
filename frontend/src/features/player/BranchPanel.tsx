"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

import { ApiError, type Schemas } from "@/lib/api/client";
import { chooseBranch } from "@/lib/api/hooks/player";

import { onOptionArrowKeys, QuizFrame } from "./QuizFrame";

// The branch choice after a module (PROMPTS.md Prompt 7, docs/frontend.md §6.8): a dialog over the
// video frame, one card per option, with a countdown that takes the default when it runs out. The
// default_choice is marked as recommended with a blue border (the backend has no explicit
// "recommended" flag). The endpoint records the branch_choice event. The choice decides what plays
// next, so the panel waits for it; a 409 (already saved) moves on, any other failure offers Continue.

type Choice = Schemas["BranchOptionOut"]["choice"];
type Chosen = { choice: Choice; timedOut: boolean };

export function BranchPanel({
  lessonId,
  moduleId,
  branch,
  onDone,
}: {
  lessonId: number;
  moduleId: number;
  branch: Schemas["BranchPoint"];
  onDone(): void;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  const [chosen, setChosen] = useState<Chosen | null>(null);
  const [failed, setFailed] = useState(false);
  const [remaining, setRemaining] = useState(branch.timeout_s);
  const fallback = branch.options.find((option) => option.choice === branch.default_choice);

  function send(next: Chosen) {
    setChosen(next);
    setFailed(false);
    chooseBranch(lessonId, { module_id: moduleId, choice: next.choice, timed_out: next.timedOut }).then(
      onDone,
      (error: unknown) => {
        if (error instanceof ApiError && !error.isTemporary) onDone();
        else setFailed(true);
      },
    );
  }

  const timeOut = useEffectEvent(() => send({ choice: branch.default_choice, timedOut: true }));
  const waiting = chosen === null;

  useEffect(() => title.current?.focus(), []);

  useEffect(() => {
    if (!waiting) return;
    const started = performance.now();
    const timer = setInterval(() => {
      const left = branch.timeout_s - (performance.now() - started) / 1000;
      setRemaining(Math.max(Math.ceil(left), 0));
      if (left <= 0) {
        clearInterval(timer);
        timeOut();
      }
    }, 250);
    return () => clearInterval(timer);
  }, [waiting, branch.timeout_s]);

  return (
    <QuizFrame labelledBy="branch-title">
      <h2
        id="branch-title"
        ref={title}
        tabIndex={-1}
        className="mb-3 text-[18px] font-semibold text-ink outline-none"
      >
        Where should the lesson go next?
      </h2>

      <div
        onKeyDown={onOptionArrowKeys}
        className={`grid gap-2.5 ${branch.options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
      >
        {branch.options.map((option) => {
          const isChosen = chosen?.choice === option.choice;
          const recommended = option.choice === branch.default_choice;
          const style = isChosen
            ? "border-2 border-primary bg-primary-soft"
            : chosen
              ? "border border-line-strong opacity-50"
              : recommended
                ? "border-2 border-primary bg-primary-soft"
                : "border border-line-strong hover:bg-surface-sunken";
          return (
            <button
              key={option.choice}
              type="button"
              disabled={chosen !== null}
              onClick={() => send({ choice: option.choice, timedOut: false })}
              className={`flex flex-col gap-1 rounded-14 p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${style}`}
            >
              <span className={`text-sm font-semibold ${recommended || isChosen ? "text-primary-hover" : "text-ink"}`}>
                {option.title}
              </span>
              <span className="text-xs text-ink-soft">{option.description}</span>
            </button>
          );
        })}
      </div>

      {waiting && (
        <div className="mt-4">
          <div className="h-1 overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-primary transition-[width] duration-1000 ease-linear motion-reduce:transition-none"
              style={{ width: `${(100 * remaining) / branch.timeout_s}%` }}
            />
          </div>
          <p className="mt-2 text-sm tabular-nums text-ink-soft">
            {fallback?.title ?? "Continuing"} in {remaining} s
          </p>
        </div>
      )}

      {chosen && !failed && (
        <p role="status" className="mt-4 text-sm text-ink-soft">
          Saving your choice…
        </p>
      )}

      {chosen && failed && (
        <div role="alert" className="mt-4 flex flex-wrap items-center gap-3">
          <p className="basis-full text-sm text-ink">We couldn&apos;t save your choice.</p>
          <button
            type="button"
            autoFocus
            onClick={() => send(chosen)}
            className="h-11 rounded-12 bg-primary px-6 font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Try again
          </button>
          <button
            type="button"
            onClick={onDone}
            className="h-11 rounded-12 border border-line-strong px-6 font-semibold text-ink hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Continue
          </button>
        </div>
      )}
    </QuizFrame>
  );
}
