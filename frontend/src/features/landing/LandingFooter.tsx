// The simple landing footer (PROMPTS.md Prompt 2, from design-reference/01-landing.html). Plain text,
// no links: there are no privacy / terms / contact pages yet, so they are not made into dead links.

export function LandingFooter() {
  return (
    <footer className="bg-surface px-8 pb-8">
      <div className="mx-auto flex max-w-[1176px] flex-wrap justify-between gap-3 px-2 pt-7 text-sm text-ink-soft">
        <span>© 2026 FourierLearn · Final Year Project F26-046</span>
        <span>Privacy · Terms · Contact</span>
      </div>
    </footer>
  );
}
