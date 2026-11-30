import Link from "next/link";

import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// The first thing a visitor sees. "Try a lesson" goes to /register when logged out (auth will send
// a logged-in student straight to /home later). "Log in" is the quieter second option.

export function Hero() {
  return (
    <section className="border-b border-border bg-muted/40">
      <Container className="flex flex-col items-start gap-6 py-20 sm:py-28">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          Maths you can see.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Ask a question in your own words and watch a short, narrated animation explain it — then
          answer a quick check and choose where to go next.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <LinkButton href="/register" size="lg">
            Try a lesson
          </LinkButton>
          <Link
            href="/login"
            className="rounded-lg px-1 text-sm font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Log in
          </Link>
        </div>
      </Container>
    </section>
  );
}
