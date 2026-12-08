"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

// A modal confirm. If confirmPhrase is set, the confirm button stays disabled until the admin types
// it, which is how delete-by-email works (docs/frontend.md §5.10). Closes on Escape or backdrop.
export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  confirmPhrase,
  onConfirm,
  onCancel,
  pending = false,
}: {
  title: string;
  message: string;
  confirmLabel: string;
  confirmPhrase?: string;
  onConfirm: () => void;
  onCancel: () => void;
  pending?: boolean;
}) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const ready = !confirmPhrase || typed === confirmPhrase;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <Card className="w-full max-w-md p-6">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
        {confirmPhrase && (
          <input
            autoFocus
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={confirmPhrase}
            className="mt-4 min-h-11 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
        )}
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={!ready || pending}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-danger px-4 text-sm font-medium text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger disabled:pointer-events-none disabled:opacity-50"
          >
            {pending ? "Working..." : confirmLabel}
          </button>
        </div>
      </Card>
    </div>
  );
}
