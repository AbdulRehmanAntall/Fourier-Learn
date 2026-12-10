"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import type { Schemas } from "@/lib/api/client";
import { definitionOptions } from "@/lib/api/hooks/player";

// The concept chips of the current moment, under the captions (docs/frontend.md §6.6). Each
// definition is fetched when its chip first appears, so opening it is instant (≤ 3 s, §4.4.1).

const SEPARATOR = "\n";

export function ChipBar({
  chips,
  open,
  onToggle,
}: {
  chips: Schemas["ChipInterval"][];
  open: string | null;
  onToggle(term: string): void;
}) {
  const queryClient = useQueryClient();
  // The time moves several times a second but the chips rarely change: compare them as text.
  const terms = chips.map((chip) => chip.term).join(SEPARATOR);

  useEffect(() => {
    if (!terms) return;
    for (const term of terms.split(SEPARATOR)) {
      void queryClient.prefetchQuery(definitionOptions(term));
    }
  }, [terms, queryClient]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map(({ term }) => (
        <button
          key={term}
          type="button"
          data-chip
          onClick={() => onToggle(term)}
          aria-haspopup="dialog"
          aria-expanded={open === term}
          className={`h-[38px] rounded-pill border px-3.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            open === term
              ? "border-primary bg-primary-soft text-ink"
              : "border-line-strong bg-transparent text-ink-2 hover:bg-surface-sunken"
          }`}
        >
          {term}
        </button>
      ))}
    </div>
  );
}
