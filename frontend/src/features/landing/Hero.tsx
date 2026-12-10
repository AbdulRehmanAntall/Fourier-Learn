"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Chip } from "@/components/ds/Chip";
import { Epicycles } from "@/components/ds/Epicycles";
import { FormulaField } from "@/components/ds/FormulaField";
import { GraphPaper } from "@/components/ds/GraphPaper";
import type { Schemas } from "@/lib/api/client";
import { useMe } from "@/lib/api/hooks/auth";
import { useCreateLesson, type OutOfScope } from "@/lib/api/hooks/lessons";
import { savePendingQuestion } from "@/lib/pendingQuestion";

import { OutOfScopeResult } from "@/features/home/OutOfScopeResult";
import { validateQuery } from "@/features/home/validation";

// The landing hero (PROMPTS.md Prompt 2, from design-reference/01-landing.html). The ask box reuses
// the real generate-lesson flow: a logged-in visitor submits straight away; a logged-out one has the
// question parked in sessionStorage and is sent to sign up, where /home picks it up after auth.

const SUGGESTIONS = [
  "Gradient of a straight line",
  "The quadratic formula",
  "Simultaneous equations",
];

export function Hero() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [outOfScope, setOutOfScope] = useState<OutOfScope | null>(null);
  const { data: me } = useMe();
  const create = useCreateLesson();
  const router = useRouter();

  function submit() {
    const found = validateQuery(query);
    setError(found);
    if (found) return;
    const text = query.trim();

    if (!me) {
      savePendingQuestion(text);
      router.push("/register");
      return;
    }

    setOutOfScope(null);
    create.mutate(text, {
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

  return (
    <section className="relative overflow-hidden px-8 pt-14">
      <GraphPaper
        className="opacity-70"
        mask="radial-gradient(ellipse 70% 60% at 50% 35%, transparent 25%, #000 80%)"
      />
      <FormulaField density="hero" />

      <div className="relative z-[2] mx-auto max-w-[1000px] text-center">
        <div className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface py-1.5 pl-1.5 pr-3.5 text-[13px] text-ink-2">
          <span className="rounded-pill bg-primary-soft px-2.5 py-0.5 font-semibold text-primary-hover">
            New
          </span>
          Built for Cambridge O-Level &amp; Additional Maths
        </div>

        <h1 className="mt-7 text-[clamp(2.75rem,9vw,6rem)] font-bold leading-none tracking-[-0.035em] text-ink">
          Maths you can{" "}
          <span className="relative font-display font-normal italic tracking-[-0.01em] text-primary">
            see.
            <svg
              aria-hidden="true"
              viewBox="0 0 200 18"
              fill="none"
              className="absolute -bottom-3 left-[-6px] w-[1.05em] text-primary"
            >
              <path
                d="M2 10 C30 2 45 2 70 10 S120 18 150 9 S190 4 198 8"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-[600px] text-[19px] leading-relaxed text-ink-soft">
          Type any question in your own words. Watch a short narrated animation explain it, check
          what stuck, and let the next lesson adapt to you.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="mx-auto mt-9 flex max-w-[680px] items-center gap-3 rounded-20 border border-line-strong bg-surface py-2 pl-[22px] pr-2 shadow-input"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="shrink-0 text-ink-soft"
          >
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
          </svg>
          <label htmlFor="hero-q" className="sr-only">
            Your maths question
          </label>
          <input
            id="hero-q"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Why does the gradient of y = x² keep changing?"
            aria-invalid={!!error}
            aria-describedby={error ? "hero-q-error" : undefined}
            className="h-12 min-w-0 flex-1 border-0 bg-transparent text-[17px] text-ink outline-none placeholder:text-ink-soft"
          />
          <button
            type="submit"
            disabled={create.isPending}
            className="flex h-[52px] shrink-0 items-center gap-2 rounded-14 bg-primary px-5 font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-60"
          >
            {create.isPending ? (
              "Working..."
            ) : (
              <>
                Show me
                <ArrowRight />
              </>
            )}
          </button>
        </form>

        {error && (
          <p id="hero-q-error" role="alert" className="mt-3 text-sm text-danger">
            {error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap justify-center gap-2">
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
          <div className="mx-auto mt-6 max-w-[680px] text-left">
            <OutOfScopeResult
              result={outOfScope}
              onPickConcept={(name) => {
                setQuery(`Explain ${name}`);
                setOutOfScope(null);
              }}
            />
          </div>
        )}
      </div>

      {/* The dark lesson preview. data-theme="dark" forces the dark token values so it stays navy in
          both page themes, matching the always-dark video surface. */}
      <div
        data-theme="dark"
        className="relative z-[2] mx-auto mt-16 max-w-[1040px] rounded-t-24 bg-ink-panel px-3.5 pt-3.5 shadow-[0_-10px_60px_-20px_rgba(37,71,244,0.35)]"
      >
        <div className="flex items-center gap-2 px-2 pb-3 pt-1 text-[13px] text-ink-soft">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          Module 2 of 4 · Rise over run
          <span className="ml-auto rounded-pill border border-line-strong px-2.5 py-0.5">
            Level 2
          </span>
          <span className="rounded-pill bg-help px-3 py-1 font-semibold text-on-help">
            I&apos;m lost
          </span>
        </div>
        <div className="relative h-[300px] overflow-hidden rounded-t-14 bg-video-bg sm:h-[340px]">
          <Epicycles />
          <p className="pointer-events-none absolute inset-x-0 bottom-[24%] text-center font-math text-[clamp(1rem,3vw,2.1rem)] italic text-ink">
            f(x) = sin x + ⅓ sin 3x + ⅕ sin 5x
          </p>
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
