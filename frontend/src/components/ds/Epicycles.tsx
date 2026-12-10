// The Fourier epicycles: three nested rotating circles whose arms trace a wave, drawn in a loop
// (PROMPTS.md Prompt 1, copied from the hero preview in design-reference/01-landing.html). Pure SVG
// plus CSS, no libraries; the spin and draw animations (and their static reduced-motion fallback)
// live in globals.css. The colours are fixed artwork: this always sits on the black video surface,
// so it does not follow the light/dark theme. aria-hidden: decorative.

export function Epicycles({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 340"
      className={`h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g stroke="#3A4566" strokeWidth="1">
        <line x1="80" y1="290" x2="940" y2="290" />
        <line x1="140" y1="30" x2="140" y2="320" />
      </g>
      <g className="fl-epi-spin1">
        <circle cx="110" cy="110" r="70" fill="none" stroke="#2B3A6B" />
        <line x1="110" y1="110" x2="180" y2="110" stroke="#5B7CFF" strokeWidth="2" />
        <g className="fl-epi-spin2">
          <circle cx="180" cy="110" r="32" fill="none" stroke="#2B3A6B" />
          <line x1="180" y1="110" x2="212" y2="110" stroke="#5B7CFF" strokeWidth="2" />
          <g className="fl-epi-spin3">
            <circle cx="212" cy="110" r="14" fill="none" stroke="#2B3A6B" />
            <circle cx="226" cy="110" r="4" fill="#F5A524" />
          </g>
        </g>
      </g>
      <path
        className="fl-epi-draw"
        d="M300 110 C330 40 360 40 390 110 S450 190 480 110 S540 30 570 110 S630 190 660 110 S720 40 750 110 S810 180 840 110 S900 60 930 90"
        fill="none"
        stroke="#7FA0FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
