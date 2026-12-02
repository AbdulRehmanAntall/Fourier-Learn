import type { ReactNode } from "react";

import { Label } from "./Label";

// Pairs a label, an input and an error line. The caller wires the input to the error with
// aria-describedby={`${id}-error`} so screen readers announce it. A field error is how a form
// shows failure, one of the four states every screen handles (docs/frontend.md §2 rule 5).
export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
