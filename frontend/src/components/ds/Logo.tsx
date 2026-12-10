// The wave mark (a nod to Fourier) plus the "FourierLearn" wordmark. The wave path is copied from
// the design reference. By default the wave is --primary and the word inherits the surrounding text
// colour; pass waveClassName / className to recolour either (the signup dark panel uses light blue).
// Presentational only: wrap it in a <Link> where it needs to navigate.

const WAVE = "M2 10 C6 1 9 1 12 10 S18 19 22 10 S26 3 28 6";

export function Logo({
  wordmark = true,
  className = "",
  waveClassName = "text-primary",
}: {
  wordmark?: boolean;
  className?: string;
  waveClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-semibold tracking-tight ${className}`}>
      <svg
        width="30"
        height="20"
        viewBox="0 0 30 20"
        aria-hidden="true"
        className={`shrink-0 ${waveClassName}`}
      >
        <path d={WAVE} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      {wordmark && <span>FourierLearn</span>}
    </span>
  );
}
