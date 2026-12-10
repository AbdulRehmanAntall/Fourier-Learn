"use client";

import { useState } from "react";

import { useLogout, useMe } from "@/lib/api/hooks/auth";
import { pauseAllVideos } from "@/lib/pauseVideos";

// The top-right user controls (PROMPTS.md Prompt 6 feedback): a log-out icon next to the theme toggle
// (a symbol, not a menu item), which asks for confirmation before logging out, plus the avatar badge.

function initialsOf(name?: string | null): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FL";
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "")).toUpperCase() || "FL";
}

export function HeaderUser() {
  const { data: user } = useMe();
  const logout = useLogout();
  const [confirming, setConfirming] = useState(false);

  function confirmLogout() {
    pauseAllVideos();
    logout.mutate();
  }

  return (
    <>
      <button
        type="button"
        aria-label="Log out"
        title="Log out"
        onClick={() => setConfirming(true)}
        className="grid h-9 w-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-sunken hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
        </svg>
      </button>

      <span
        className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-primary text-[13px] font-semibold text-on-primary"
        aria-hidden="true"
      >
        {initialsOf(user?.name)}
      </span>

      {confirming && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4"
          onClick={() => setConfirming(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-18 border border-line bg-surface p-6 text-ink shadow-[0_30px_60px_-20px_rgba(11,21,51,.5)]"
          >
            <h2 id="logout-title" className="text-lg font-semibold">
              Log out?
            </h2>
            <p className="mt-1.5 text-sm text-ink-soft">You&apos;ll need to log in again to keep learning.</p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirming(false)}
                className="h-11 rounded-12 border border-line-strong bg-surface px-5 text-sm font-semibold text-ink hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmLogout}
                disabled={logout.isPending}
                className="h-11 rounded-12 bg-primary px-5 text-sm font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
              >
                {logout.isPending ? "Logging out…" : "Log out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
