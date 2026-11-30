import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

// What makes the lessons adapt (docs/frontend.md §5.1). Described in student language, with no
// invented numbers. The id lets the header's "Adapts to you" link scroll here.

const POINTS = [
  {
    title: "Three levels",
    body: "Every idea comes at three levels, from a gentle start to exam-style, and you move between them as you go.",
  },
  {
    title: "An “I’m Lost” button",
    body: "Stuck on a part? Replay just that part, explained more simply.",
  },
  {
    title: "Concept chips",
    body: "Tap a highlighted term to see what it means without leaving the lesson.",
  },
  {
    title: "A confidence profile",
    body: "Your confidence in each concept updates as you learn, so lessons meet you where you are.",
  },
];

export function AdaptsToYou() {
  return (
    <section id="adapts-to-you" className="scroll-mt-20 bg-muted/40">
      <Container className="py-20">
        <h2 className="text-3xl font-bold tracking-tight">Adapts to you</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {POINTS.map((point) => (
            <Card key={point.title} className="p-6">
              <h3 className="font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{point.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
