import type { InputHTMLAttributes } from "react";

// A text input styled from the tokens. min-h-11 keeps it a 44px touch target, and aria-invalid
// turns the border red so a failed field reads as failed (docs/frontend.md §10).
export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`min-h-11 w-full rounded-lg border border-border bg-card px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-accent aria-invalid:border-danger ${className}`}
      {...props}
    />
  );
}
