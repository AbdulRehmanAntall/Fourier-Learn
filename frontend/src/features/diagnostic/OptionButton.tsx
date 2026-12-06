import type { ReactNode } from "react";

// One answer choice as a large, selectable button (docs/frontend.md §5.3). Highlights when picked.
export function OptionButton({
  children,
  selected,
  onClick,
}: {
  children: ReactNode;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-12 w-full items-center rounded-lg border px-4 py-2 text-left text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        selected
          ? "border-accent bg-accent-muted font-medium"
          : "border-border bg-card hover:bg-muted"
      }`}
    >
      {children}
    </button>
  );
}
