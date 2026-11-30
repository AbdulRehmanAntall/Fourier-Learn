import Link from "next/link";

import { ThemeToggle } from "@/components/ThemeToggle";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// The top bar on the public pages. Logged-out only for now; the logged-in version (Home/Progress/
// account menu) arrives with auth in the next feature. The section links point at the landing page
// with a hash, so they work from /topics too.

const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#adapts-to-you", label: "Adapts to you" },
  { href: "/topics", label: "Topics" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <WaveMark />
          FourierLearn
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
          >
            Log in
          </Link>
          <LinkButton href="/register">Try a lesson</LinkButton>
        </div>
      </Container>
    </header>
  );
}

// A little sine wave for the logo — a nod to Fourier.
function WaveMark() {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="h-5 w-6 text-accent"
      aria-hidden="true"
    >
      <path d="M1 12c3-9 6-9 8 0s5 9 8 0 5-9 7 0" />
    </svg>
  );
}
