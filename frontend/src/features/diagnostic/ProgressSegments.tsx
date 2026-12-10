// The segmented progress bar in the diagnostic header (PROMPTS.md onboarding redesign): one 6px
// segment per question. Segments before the current one are solid primary (answered), the current one
// is primary at 45% opacity, and the rest are the border colour (upcoming). On the "all set" screen
// every segment is solid. Exposed as a real progressbar for assistive tech.
export function ProgressSegments({
  total,
  currentIndex,
  done = false,
}: {
  total: number;
  // 0-based position of the question being shown.
  currentIndex: number;
  done?: boolean;
}) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done ? total : currentIndex}
      aria-label={done ? "Diagnostic complete" : `Question ${currentIndex + 1} of ${total}`}
      className="flex w-full max-w-[420px] items-center gap-1.5"
    >
      {Array.from({ length: total }).map((_, i) => {
        const fill =
          done || i < currentIndex
            ? "bg-primary"
            : i === currentIndex
              ? "bg-primary/45"
              : "bg-line";
        return <span key={i} className={`h-1.5 flex-1 rounded-full ${fill}`} aria-hidden="true" />;
      })}
    </div>
  );
}
