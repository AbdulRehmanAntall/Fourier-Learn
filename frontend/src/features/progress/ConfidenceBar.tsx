import { toPercent } from "./confidence";

// A labelled percentage bar, used for both a topic area and a single concept (docs/frontend.md §5.6).
export function ConfidenceBar({
  label,
  score,
  syllabusCode,
}: {
  label: string;
  score: number;
  syllabusCode?: string;
}) {
  const pct = toPercent(score);
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2">
          {label}
          {syllabusCode && (
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {syllabusCode}
            </span>
          )}
        </span>
        <span className="tabular-nums text-muted-foreground">{pct}%</span>
      </div>
      <div
        className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label} confidence`}
      >
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
