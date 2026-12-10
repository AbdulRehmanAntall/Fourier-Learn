// The Fourier epicycles for the sign up / log in panel (PROMPTS.md Prompt 3), copied exactly from
// design-reference/02-signup.html: view box 0 0 520 240, three nested rotating groups, and a fully
// visible wave. The rotation (and its static reduced-motion fallback) lives in globals.css
// (.fl-auth-epi-*). preserveAspectRatio="xMinYMid meet" keeps the circles anchored to the left as the
// panel height changes. Fixed artwork colours: it always sits on the dark navy panel. aria-hidden.

export function AuthEpicycles({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 240"
      preserveAspectRatio="xMinYMid meet"
      className={`h-full w-full ${className}`}
      aria-hidden="true"
    >
      <g className="fl-auth-epi-1">
        <circle cx="120" cy="120" r="80" fill="none" stroke="#26335A" />
        <line x1="120" y1="120" x2="200" y2="120" stroke="#5B7CFF" strokeWidth="2" />
        <g className="fl-auth-epi-2">
          <circle cx="200" cy="120" r="36" fill="none" stroke="#26335A" />
          <line x1="200" y1="120" x2="236" y2="120" stroke="#5B7CFF" strokeWidth="2" />
          <g className="fl-auth-epi-3">
            <circle cx="236" cy="120" r="16" fill="none" stroke="#26335A" />
            <circle cx="252" cy="120" r="5" fill="#F5A524" />
          </g>
        </g>
      </g>
      <path
        d="M300 120 C318 60 336 60 354 120 S390 180 408 120 S444 60 462 120 S498 170 516 130"
        fill="none"
        stroke="#7FA0FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
