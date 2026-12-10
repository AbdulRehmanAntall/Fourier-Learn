import Link from "next/link";
import type { ReactNode } from "react";

import { GraphPaper } from "@/components/ds/GraphPaper";
import { Logo } from "@/components/ds/Logo";

import { AuthEpicycles } from "./AuthEpicycles";

// The split-screen shell shared by sign up and log in (PROMPTS.md Prompt 3, from
// design-reference/02-signup.html). The whole thing is exactly one viewport tall and never scrolls:
// the root is h-dvh with overflow hidden. The left panel is 50% and forced to the dark tokens so it
// stays navy in either theme; it is hidden below 900px. The right 50% holds the form and centres it,
// and is allowed to scroll on its own only when the viewport is shorter than 680px.

const BENEFITS = [
  "Narrated animations built for your exact question",
  "A simpler version whenever you press I'm lost",
  "A map of what you know, updated as you learn",
];

// Decorative formulas kept in the empty top-right and middle-right areas, under the text (z-index),
// at low opacity so they never clutter the heading or benefit lines.
const FORMULAS = [
  { text: "dy/dx = 2x", left: "62%", top: "7%", size: 24, opacity: 0.2 },
  { text: "A = πr²", left: "80%", top: "21%", size: 19, opacity: 0.16 },
  { text: "∫ x² dx", left: "71%", top: "37%", size: 24, opacity: 0.18 },
  { text: "sin²θ + cos²θ = 1", left: "58%", top: "52%", size: 20, opacity: 0.14 },
  { text: "m = Δy ⁄ Δx", left: "77%", top: "67%", size: 18, opacity: 0.14 },
];

export function AuthSplit({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh overflow-hidden bg-surface">
      <aside
        data-theme="dark"
        className="relative hidden w-1/2 flex-col overflow-hidden bg-ink-panel py-[clamp(28px,4vh,44px)] pl-[clamp(32px,4vw,56px)] pr-[clamp(32px,4vw,56px)] text-ink min-[900px]:flex"
      >
        <GraphPaper size={44} className="opacity-80" />
        <div aria-hidden="true" className="text-primary-hover">
          {FORMULAS.map((f) => (
            <span
              key={f.text}
              className="absolute whitespace-nowrap font-math italic"
              style={{ left: f.left, top: f.top, fontSize: `${f.size}px`, opacity: f.opacity }}
            >
              {f.text}
            </span>
          ))}
        </div>

        <Link
          href="/"
          className="relative z-10 flex items-center gap-2.5 self-start rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-hover"
        >
          <Logo waveClassName="text-primary-hover" />
        </Link>

        <div className="relative z-10 mt-[clamp(24px,5vh,56px)] h-[clamp(120px,20vh,200px)] w-full max-w-[520px]">
          <AuthEpicycles />
        </div>

        <h2 className="relative z-10 mt-[clamp(20px,4vh,40px)] max-w-[520px] text-[clamp(36px,3.6vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">
          Every question deserves{" "}
          <span className="font-display font-normal italic text-primary-hover">a picture.</span>
        </h2>

        <ul className="relative z-10 mt-6 flex flex-col gap-2.5 text-[15px] text-ink-2">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center gap-3">
              <CheckIcon />
              {benefit}
            </li>
          ))}
        </ul>

        <p className="relative z-10 mt-auto pt-8 text-[13px] text-ink-soft">
          Cambridge O-Level Mathematics · Additional Mathematics
        </p>
      </aside>

      <div className="flex-1 overflow-hidden [@media(max-height:680px)]:overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
      className="shrink-0 text-primary-hover"
    >
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}
