"use client";

import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { variantFileUrl } from "@/lib/api/client";
import { useDemoVariant } from "@/lib/api/hooks/demo";

// One fixture module, played only when clicked (docs/frontend.md §5.1). If nothing is rendered yet
// the hook returns null and the whole section is skipped. No empty frame, no error.

export function Demo() {
  const { data } = useDemoVariant();
  const [playing, setPlaying] = useState(false);

  if (!data) return null;

  const src = variantFileUrl(data.cacheKey, data.video);

  return (
    <section className="bg-muted/40">
      <Container className="py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">See one in action</h2>
        <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
          A real module from FourierLearn. Press play to watch it.
        </p>

        <div className="mx-auto mt-8 aspect-video w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-black">
          {playing ? (
            <video src={src} controls autoPlay playsInline className="h-full w-full" />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play the demo lesson"
              className="group flex h-full w-full items-center justify-center bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7 text-black">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}
