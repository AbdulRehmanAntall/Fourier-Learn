"use client";

import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { useMe } from "@/lib/api/hooks/auth";
import { useAnswerDiagnostic, useDiagnostic, type CheckItem } from "@/lib/api/hooks/diagnostic";
import { peekPendingQuestion } from "@/lib/pendingQuestion";

import { DiagnosticDone } from "./DiagnosticDone";
import { DiagnosticHeader } from "./DiagnosticHeader";
import { DiagnosticIntro } from "./DiagnosticIntro";
import { ProgressSegments } from "./ProgressSegments";
import { QuestionScreen, UNSURE } from "./QuestionScreen";

// Orchestrates the three onboarding screens (PROMPTS.md onboarding redesign) around the UNCHANGED
// diagnostic API: GET /api/diagnostic for the current item and progress, POST /api/diagnostic/answers
// to record one answer. The intro is a client-side gate before the first question; completion shows
// the "all set" screen instead of redirecting, and its button is what leaves the flow.
//
// The API only ever exposes the current pending item, so to support "Back" we keep a session trail of
// the questions answered in this sitting. A previously answered question is shown read-only on Back,
// because the backend is forward-only (it rejects answering anything but the current item).

type Answered = { item: CheckItem; selected: string; index: number };

export function DiagnosticFlow() {
  const me = useMe();
  const { data, isPending, isError, refetch } = useDiagnostic();
  const answer = useAnswerDiagnostic();
  const router = useRouter();

  const [started, setStarted] = useState(false);
  const [liveSelected, setLiveSelected] = useState<string | null>(null);
  const [trail, setTrail] = useState<Answered[]>([]);
  // null = looking at the live (current) question; otherwise an index into `trail` being reviewed.
  const [reviewIndex, setReviewIndex] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  const pending = usePendingQuestion();
  const fullName = me.data?.name?.trim() ?? "";
  const firstName = fullName.split(/\s+/)[0] || "there";

  if (isPending || me.isPending) {
    return (
      <Shell>
        <Centered>
          <span className="text-sm text-ink-soft">Loading your warm-up…</span>
        </Centered>
      </Shell>
    );
  }

  if (isError || !data) {
    return (
      <Shell>
        <Centered>
          <p className="text-ink-soft">We couldn&apos;t load the diagnostic.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 font-semibold text-primary hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Try again
          </button>
        </Centered>
      </Shell>
    );
  }

  // Done: show the confirmation and leave only when the student presses the button.
  if (data.complete || !data.item) {
    const leave = () => {
      setLeaving(true);
      router.replace("/home");
    };
    return (
      <Shell
        center={<ProgressSegments total={data.total} currentIndex={data.total} done />}
        right={<RightText>Done</RightText>}
      >
        <DiagnosticDone
          firstName={firstName}
          buildMode={!!pending && pending.trim().length > 0}
          onContinue={leave}
          continuing={leaving}
        />
      </Shell>
    );
  }

  // Intro: only before the very first question, and only if it has not been dismissed.
  if (!started && data.answered === 0) {
    return (
      <Shell right={<RightText>Signed in as {fullName}</RightText>}>
        <DiagnosticIntro questionCount={data.total} onStart={() => setStarted(true)} />
      </Shell>
    );
  }

  const liveItem = data.item; // narrowed to CheckItem by the guard above
  const shown = reviewIndex !== null ? trail[reviewIndex] : null;
  const item = shown ? shown.item : liveItem;
  const displayIndex = shown ? shown.index : data.answered;
  const selected = shown ? shown.selected : liveSelected;
  const isLast = data.answered === data.total - 1;
  const canBack = reviewIndex !== null ? reviewIndex > 0 : trail.length > 0;

  const select = (value: string) => {
    if (reviewIndex !== null) return; // answered questions are locked (the backend is forward-only)
    setLiveSelected(value);
  };

  const back = () => {
    if (reviewIndex !== null) {
      if (reviewIndex > 0) setReviewIndex(reviewIndex - 1);
    } else if (trail.length > 0) {
      setReviewIndex(trail.length - 1);
    }
  };

  const next = () => {
    if (reviewIndex !== null) {
      // Walking forward through already-answered questions back to the live one.
      setReviewIndex(reviewIndex < trail.length - 1 ? reviewIndex + 1 : null);
      return;
    }
    if (!liveSelected || answer.isPending) return;
    if (liveSelected === UNSURE) {
      // TODO(backend): POST /api/diagnostic/answers rejects any selected_option that is not one of the
      // item's options (HTTP 422), so there is no way to record "I'm not sure yet" as a skip. This is
      // left as a no-op until the API gains a nullable answer or an explicit skip flag.
      return;
    }
    const submittedIndex = data.answered;
    const chosen = liveSelected;
    answer.mutate(
      { check_id: liveItem.id, selected_option: chosen },
      {
        onSuccess: () => {
          setTrail((t) => [...t, { item: liveItem, selected: chosen, index: submittedIndex }]);
          setLiveSelected(null);
          setReviewIndex(null);
        },
      },
    );
  };

  return (
    <Shell
      center={<ProgressSegments total={data.total} currentIndex={displayIndex} />}
      right={
        <RightText>
          Question <span className="font-semibold text-ink">{displayIndex + 1}</span> of {data.total}
        </RightText>
      }
    >
      <QuestionScreen
        key={`${item.id}-${displayIndex}`}
        item={item}
        displayIndex={displayIndex}
        selected={selected}
        onSelect={select}
        onNext={next}
        onBack={back}
        canBack={canBack}
        isLast={isLast}
        submitting={answer.isPending}
        readOnly={reviewIndex !== null}
      />
    </Shell>
  );
}

// Reads the parked landing-page question without consuming it, in a way that is stable across renders
// and safe during server rendering (it reads nothing on the server).
function usePendingQuestion(): string | null {
  return useSyncExternalStore(
    () => () => {},
    () => peekPendingQuestion(),
    () => null,
  );
}

function Shell({
  children,
  center,
  right,
}: {
  children: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-ink">
      <DiagnosticHeader center={center} right={right} />
      <main className="relative flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 text-center">
      {children}
    </div>
  );
}

function RightText({ children }: { children: React.ReactNode }) {
  return <span className="truncate text-sm text-ink-soft">{children}</span>;
}
