"use client";

import Link from "next/link";

import { Logo } from "@/components/ds/Logo";
import type { Schemas } from "@/lib/api/client";

import type { GenerationStage } from "./lessonMachine";

// The "building your lesson" state (PROMPTS.md Prompt 5, from design-reference/04-building-lesson.html),
// shown full screen while the first module is generated. Honest about what it knows: the step list is
// driven by the real backend stage (not a timer), the bar fills by stage (no fake percentage or
// countdown), and "Ready to play" never shows done here because the machine leaves for the player the
// moment the first module is ready. The blueprint sketch is decorative and generic. There is no
// cancel-lesson endpoint, so Cancel just returns home; and no warm-up question source, so that card is
// left out (see the summary).

type Lesson = Schemas["Lesson"];

const STEP_LABELS = [
  "Understood your question",
  "",
  "Animating and narrating module 1",
  "Ready to play",
];

// planning/parameters settle the plan (step 2); narration/rendering build module 1 (step 3). Step 1
// (understood) is always done once we are generating; "Ready to play" (step 4) is never done here.
function activeStep(stage: GenerationStage | null): number {
  return stage === "narration" || stage === "rendering" ? 2 : 1;
}

// The bar reflects the real stage, nothing finer. No seconds, no per-module percentage.
function barFill(stage: GenerationStage | null): number {
  switch (stage) {
    case "planning":
      return 30;
    case "parameters":
      return 52;
    case "narration":
      return 72;
    case "rendering":
      return 90;
    default:
      return 15;
  }
}

export function BuildingScreen({
  lesson,
  stage,
}: {
  lesson: Lesson | undefined;
  stage: GenerationStage | null;
}) {
  const modules = lesson?.modules ?? [];
  const n = modules.length;
  const level = modules[0]?.level ?? 2;
  const active = activeStep(stage);
  const question = lesson?.query_text?.trim();

  const plannedLabel =
    n > 0 ? `Planned ${n} module${n === 1 ? "" : "s"} at Level ${level}` : "Planning your modules";
  const labels = [STEP_LABELS[0], plannedLabel, STEP_LABELS[2], STEP_LABELS[3]];

  return (
    <div className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg text-ink">
      <header className="flex h-16 shrink-0 items-center gap-6 border-b border-line bg-surface px-8">
        <Link
          href="/home"
          className="rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Logo />
        </Link>
        <Link
          href="/home"
          className="ml-auto rounded text-sm font-medium text-ink-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Cancel
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-wrap items-stretch gap-12 px-8 py-12">
        {/* Blueprint preview: decorative, generic, always navy. */}
        <section
          aria-label="Lesson preview"
          data-theme="dark"
          className="relative min-h-[460px] flex-[1.35_1_520px] overflow-hidden rounded-24 bg-ink-panel"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(#16204A 1px,transparent 1px),linear-gradient(90deg,#16204A 1px,transparent 1px)," +
                "linear-gradient(#111938 1px,transparent 1px),linear-gradient(90deg,#111938 1px,transparent 1px)",
              backgroundSize: "80px 80px,80px 80px,16px 16px,16px 16px",
            }}
          />
          <div className="absolute left-6 top-5 flex items-center gap-2 text-[13px] font-medium text-ink-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary-hover motion-reduce:animate-none" />
            Sketching the first module
          </div>
          <svg viewBox="0 0 700 560" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <line x1="60" y1="380" x2="660" y2="380" stroke="#4A5A8C" strokeWidth="1.5" />
            <line x1="200" y1="80" x2="200" y2="520" stroke="#4A5A8C" strokeWidth="1.5" />
            <path
              className="fl-blueprint-draw"
              d="M150 140 Q 350 760 550 140"
              fill="none"
              stroke="#7FA0FF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line x1="270" y1="380" x2="270" y2="460" stroke="#F5A524" strokeDasharray="5 6" />
            <line x1="430" y1="380" x2="430" y2="460" stroke="#F5A524" strokeDasharray="5 6" />
            <line x1="350" y1="380" x2="350" y2="450" stroke="#4A5A8C" strokeDasharray="3 5" />
            <circle cx="270" cy="380" r="7" fill="#F5A524" />
            <circle cx="430" cy="380" r="7" fill="#F5A524" />
          </svg>
          <p className="absolute bottom-5 left-6 right-6 text-xs text-ink-soft">
            Preview of the plan, not the final video
          </p>
        </section>

        <section className="flex flex-[1_1_380px] flex-col">
          <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-primary">
            Building your lesson
          </p>
          <h1 className="mt-2.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.025em] text-ink">
            {question || "Putting your lesson together"}
          </h1>

          <ol className="mt-7 flex flex-col gap-0.5 text-[15px]">
            {labels.map((label, i) => {
              const stepState =
                i === 0 ? "done" : i < active ? "done" : i === active ? "active" : "todo";
              return <StepRow key={i} label={label} state={stepState} />;
            })}
          </ol>

          <div className="mt-5">
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
                style={{ width: `${barFill(stage)}%` }}
              />
            </div>
            <p className="mt-2 text-[13px] text-ink-soft">
              {n > 1
                ? `Modules 2 to ${n} keep building while you watch.`
                : "Getting your first module ready."}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

function StepRow({ label, state }: { label: string; state: "done" | "active" | "todo" }) {
  if (state === "active") {
    return (
      <li className="-mx-3.5 flex items-center gap-3.5 rounded-14 border border-line-strong bg-surface px-3.5 py-3">
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          className="animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        >
          <circle cx="13" cy="13" r="10" fill="none" className="stroke-line" strokeWidth="3" />
          <path
            d="M13 3a10 10 0 0 1 10 10"
            fill="none"
            className="stroke-primary"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-semibold text-ink">{label}</span>
      </li>
    );
  }

  return (
    <li className={`flex items-center gap-3.5 py-2.5 ${state === "todo" ? "text-ink-soft" : ""}`}>
      {state === "done" ? (
        <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-primary">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
            className="text-on-primary"
          >
            <path d="M5 12l5 5 9-10" />
          </svg>
        </span>
      ) : (
        <span className="h-[24px] w-[24px] shrink-0 rounded-full border-2 border-line-strong" />
      )}
      <span className={state === "done" ? "text-ink" : ""}>{label}</span>
    </li>
  );
}
