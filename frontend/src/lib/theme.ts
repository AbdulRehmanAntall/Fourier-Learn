// Light/dark theme, stored as a UI preference only (never anything about the user, so this does
// not touch the "session lives in a cookie" rule, docs/frontend.md §2 rule 8). The default is
// light: dark happens only when the student has chosen it before.

export const THEME_STORAGE_KEY = "fl-theme";

export type Theme = "light" | "dark";

/** Which theme a stored value means. Anything that is not exactly "dark" is light, so a missing
 * or corrupt value falls back to the light default. */
export function resolveTheme(stored: string | null): Theme {
  return stored === "dark" ? "dark" : "light";
}

// Runs in <head> before the page paints, so there is no flash of the wrong theme. It reads the
// saved choice and sets data-theme on <html>; if storage is blocked it falls back to light.
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});document.documentElement.dataset.theme=t==="dark"?"dark":"light";}catch(e){document.documentElement.dataset.theme="light";}})();`;
