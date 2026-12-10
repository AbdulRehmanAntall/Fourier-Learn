"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

// The sun/moon button. It flips the theme through the ThemeProvider (which recolours the whole app
// via the tokens in globals.css and remembers the choice). Both icons are always rendered and CSS
// shows the one matching the current theme, so there is nothing to hydrate and no flash; the
// aria-label is driven by the provider state and names the action the button performs.
//
// Pass `className` to restyle the button container (the redesign AppHeader uses a bordered square);
// with no className it keeps the default ghost look used by the existing header.

const DEFAULT_CLASS =
  "inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-muted " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={className ?? DEFAULT_CLASS}
    >
      {/* Moon shows in light mode (tap to go dark); sun shows in dark mode (tap to go light). */}
      <MoonIcon className="block dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={`h-5 w-5 ${className ?? ""}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-5 w-5 ${className ?? ""}`}
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
