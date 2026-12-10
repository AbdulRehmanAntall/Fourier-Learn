import type { ButtonHTMLAttributes } from "react";

// A pill button for suggestion chips and concept chips (PROMPTS.md Prompt 1). The selected state is
// the blue-tinted look used for a chosen concept; leave `selected` undefined for plain suggestions.
// aria-pressed reflects the selected state so it reads as a toggle when one is given.

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

const base =
  "inline-flex items-center gap-2 rounded-pill border px-3.5 py-2 text-sm font-medium " +
  "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none " +
  "disabled:opacity-50";

export function Chip({ selected, className = "", type, ...props }: ChipProps) {
  const state = selected
    ? "border-primary bg-primary-soft text-primary"
    : "border-line bg-surface text-ink-2 hover:bg-surface-sunken";
  return (
    <button
      type={type ?? "button"}
      aria-pressed={selected}
      className={`${base} ${state} ${className}`}
      {...props}
    />
  );
}
