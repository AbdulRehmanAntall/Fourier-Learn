import Link from "next/link";

import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// The first thing a visitor sees. "Try a lesson" goes to /register when logged out (auth will send
// a logged-in student straight to /home later). "Log in" is the quieter second option.

export function Hero() {
  return (
    <section className="border-b border-border bg-muted/40">
      <Container className="flex flex-col items-center gap-6 py-24 text-center sm:py-32">
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Maths you can see.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-balance text-muted-foreground sm:text-xl">
          Ask a question in your own words and watch a short, narrated animation explain it, then
          answer a quick check and choose where to go next.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-5">
          <LinkButton href="/register" size="lg">
            Try a lesson
          </LinkButton>
          <Link
            href="/login"
            className="rounded-lg px-1 text-base font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Log in
          </Link>
        </div>
      </Container>
    </section>
  );
}
