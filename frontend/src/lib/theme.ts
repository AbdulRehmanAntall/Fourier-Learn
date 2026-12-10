// Light/dark theme, stored as a UI preference only (never anything about the user, so this does
// not touch the "session lives in a cookie" rule, docs/frontend.md §2 rule 8). An explicit choice
// always wins; with no choice saved yet, the redesign (PROMPTS.md Prompt 1) follows the OS
// preference instead of forcing light.

export const THEME_STORAGE_KEY = "fl-theme";

export type Theme = "light" | "dark";

/** Which theme an explicit stored value means. Anything that is not exactly "dark" is light, so a
 * corrupt value falls back to light. Used to read back a choice the student has already made; the
 * "nothing saved yet" case is handled by the init script and the provider via the OS preference. */
export function resolveTheme(stored: string | null): Theme {
  return stored === "dark" ? "dark" : "light";
}

/** The OS colour-scheme preference, or "light" when it cannot be read (SSR, old browsers). */
export function systemTheme(): Theme {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Runs in <head> before the page paints, so there is no flash of the wrong theme. A saved "dark"
// or "light" wins; with nothing saved it uses the OS preference; if storage is blocked it falls
// back to light.
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var d=t==="dark"||(t!=="light"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";}catch(e){document.documentElement.dataset.theme="light";}})();`;
