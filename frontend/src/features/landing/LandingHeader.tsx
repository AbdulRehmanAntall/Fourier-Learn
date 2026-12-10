import Link from "next/link";

import { LinkButton } from "@/components/ds/Button";
import { Logo } from "@/components/ds/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

// The public landing header (PROMPTS.md Prompt 2, from design-reference/01-landing.html). The centre
// links smooth-scroll to the sections below (global scroll-behavior in globals.css); the ids match
// the sections in this page and the ones the shared /topics header links back to.

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#adapts-to-you", label: "Adapts to you" },
  { href: "#topics", label: "Topics" },
];

export function LandingHeader() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-6 px-8 py-5">
      <Link
        href="/"
        className="rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Logo />
      </Link>

      <nav className="flex flex-1 flex-wrap justify-center gap-7 text-[15px]">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded text-ink-2 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <ThemeToggle className="grid h-10 w-10 place-items-center rounded-[10px] border border-line bg-surface text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        <Link
          href="/login"
          className="rounded-lg px-3.5 py-2.5 font-medium text-ink hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Log in
        </Link>
        <LinkButton href="/register" variant="dark">
          Start free
        </LinkButton>
      </div>
    </header>
  );
}
