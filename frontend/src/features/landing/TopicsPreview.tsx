"use client";

import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { useTopics } from "@/lib/api/hooks/topics";

// A taste of the topic areas on the landing page, each linking to the full /topics page. Shows the
// four states every screen must (docs/frontend.md §2 rule 5); for this optional preview the error
// and empty states stay small and quiet.

export function TopicsPreview() {
  const { data, isPending, isError, refetch } = useTopics();

  return (
    <section id="topics" className="scroll-mt-20">
      <Container className="py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Topics we cover</h2>
          <Link
            href="/topics"
            className="rounded-lg text-base font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            See all topics →
          </Link>
        </div>

        <div className="mt-8">
          {isPending && (
            <div className="flex flex-wrap gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-36" />
              ))}
            </div>
          )}

          {isError && (
            <p className="text-sm text-muted-foreground">
              Couldn&apos;t load topics.{" "}
              <button
                onClick={() => refetch()}
                className="rounded font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Try again
              </button>
            </p>
          )}

          {data && data.length === 0 && (
            <p className="text-sm text-muted-foreground">Topics are coming soon.</p>
          )}

          {data && data.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {data.map((area) => (
                <li key={area.topic_area}>
                  <Link
                    href="/topics"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 text-base font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {area.topic_area}
                    <span className="text-xs text-muted-foreground">{area.concepts.length}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
