import type { ReactNode } from "react";

// Sign up and log in are full-screen split layouts (PROMPTS.md Prompt 3): the logo lives in the left
// panel, so there is no shared top header here. Each page renders AuthSplit, which fills the viewport.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
