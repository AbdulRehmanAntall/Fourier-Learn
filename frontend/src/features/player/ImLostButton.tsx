// "I'm lost": one tap, or the L key (PROMPTS.md Prompt 6, docs/frontend.md §6.7). It lives in the
// bottom row so it stays visible while paused, in fullscreen, and on a tablet in portrait, and never
// ends up in a menu (SRS requirement). Disabled only while a press is already being handled.
export function ImLostButton({ disabled, onPress }: { disabled: boolean; onPress(): void }) {
  return (
    <button
      type="button"
      onClick={onPress}
      disabled={disabled}
      aria-keyshortcuts="L"
      title="I'm lost (L)"
      className="flex h-[46px] shrink-0 items-center gap-2 rounded-12 bg-help px-5 text-[15px] font-bold text-on-help transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" />
      </svg>
      I&apos;m lost
    </button>
  );
}
