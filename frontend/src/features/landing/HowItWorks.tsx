import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

// Three plain steps (docs/frontend.md §5.1). The id lets the header's "How it works" link scroll
// here.

const STEPS = [
  { title: "Ask a question", body: "Type what you're stuck on in your own words." },
  {
    title: "Watch it explained",
    body: "Short narrated, animated modules build the idea one step at a time.",
  },
  { title: "Check and choose", body: "Answer a quick check, then pick where to go next." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <Container className="py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Card className="h-full p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-muted text-base font-semibold text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{step.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
