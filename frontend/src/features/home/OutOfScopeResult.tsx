import Link from "next/link";

import { Card } from "@/components/ui/Card";
import type { OutOfScope } from "@/lib/api/hooks/lessons";

// Shown when the backend says the query is out of scope (docs/frontend.md §5.4, UC 4.3 alternative).
// We show its message and the nearer concepts as buttons that refill the box, plus a link to topics.
export function OutOfScopeResult({
  result,
  onPickConcept,
}: {
  result: OutOfScope;
  onPickConcept: (name: string) => void;
}) {
  return (
    <Card className="mt-4 p-6">
      <p className="text-sm">{result.message}</p>

      {result.nearest_concepts.length > 0 && (
        <>
          <p className="mt-4 text-sm font-medium">Did you mean:</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {result.nearest_concepts.map((concept) => (
              <button
                key={concept.id}
                type="button"
                onClick={() => onPickConcept(concept.name)}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Explain {concept.name}
              </button>
            ))}
          </div>
        </>
      )}

      <p className="mt-4 text-sm">
        <Link href="/topics" className="font-medium text-accent hover:underline">
          Browse all topics →
        </Link>
      </p>
    </Card>
  );
}
