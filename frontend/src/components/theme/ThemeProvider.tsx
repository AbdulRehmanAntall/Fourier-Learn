"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

// Central controller for the light/dark theme (PROMPTS.md Prompt 1). The no-flash script in the
// root layout has already set data-theme on <html> before paint (saved choice, else OS preference).
// This provider treats that attribute as the source of truth: it reads it through
// useSyncExternalStore (so SSR and hydration both see "light" and there is no mismatch), flips it on
// request, saves an explicit choice, and keeps following the OS until the student chooses.

type ThemeContextValue = {
  theme: Theme;
  setTheme: (next: Theme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

// A plain event is enough to notify the store: every write goes through apply(), which dispatches it.
const THEME_EVENT = "fl-theme-change";

function domTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function serverTheme(): Theme {
  return "light";
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

function storedChoice(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, domTheme, serverTheme);

  const apply = useCallback((next: Theme, persist: boolean) => {
    document.documentElement.dataset.theme = next;
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Storage can be blocked (private mode); the theme still changes for this visit.
      }
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  // Follow the OS while the student has made no explicit choice. Re-checked inside the handler so a
  // later toggle (which saves a choice) stops the OS from overriding it.
  useEffect(() => {
    if (storedChoice() !== null || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (storedChoice() !== null) return;
      apply(mq.matches ? "dark" : "light", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [apply]);

  const setTheme = useCallback((next: Theme) => apply(next, true), [apply]);
  const toggle = useCallback(() => apply(domTheme() === "dark" ? "light" : "dark", true), [apply]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggle }}>{children}</ThemeContext.Provider>
  );
}

/** Read and control the theme. Must be used under <ThemeProvider> (it wraps the whole app in the
 * root layout). */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
