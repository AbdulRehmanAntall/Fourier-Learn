import Link from "next/link";

// "Pick a topic, or ask anything" (PROMPTS.md Prompt 2, from design-reference/01-landing.html): eight
// topic tiles, each a formula in the maths serif over the topic name, linking to the existing /topics
// flow. The tiles are the design's fixed set; the full list lives on /topics. The id lets the header
// "Topics" link scroll here.

const TILES = [
  { formula: "ax² + bx + c", name: "Algebra" },
  { formula: "f(x) = 2x − 1", name: "Functions & graphs" },
  { formula: "y = mx + c", name: "Coordinate geometry" },
  { formula: "sin θ ⁄ cos θ", name: "Trigonometry" },
  { formula: "dy ⁄ dx", name: "Differentiation" },
  { formula: "∫ f(x) dx", name: "Integration" },
  { formula: "s = ut + ½at²", name: "Travel graphs" },
  { formula: "→AB = b − a", name: "Vectors" },
];

export function TopicsPreview() {
  return (
    <section id="topics" className="scroll-mt-20 border-t border-line bg-surface px-8 py-24">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(2rem,5vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink">
            Pick a topic, <span className="font-display font-normal italic">or ask anything.</span>
          </h2>
          <Link
            href="/topics"
            className="rounded font-semibold text-primary hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Browse all topics →
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {TILES.map((tile) => (
            <li key={tile.name}>
              <Link
                href="/topics"
                className="flex h-full flex-col gap-7 rounded-18 border border-line bg-surface p-5 text-ink transition-colors hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="font-math text-[22px] italic text-primary">{tile.formula}</span>
                <span className="font-semibold">{tile.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
