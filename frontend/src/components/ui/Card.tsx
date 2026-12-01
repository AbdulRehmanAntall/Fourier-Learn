import type { ReactNode } from "react";

// A plain surface: rounded corners, a border and the card background. Used for every boxed thing.

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-border bg-card ${className}`}>{children}</div>;
}
