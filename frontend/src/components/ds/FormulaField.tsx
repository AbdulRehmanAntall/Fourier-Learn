import type { CSSProperties, ReactNode } from "react";

// A decorative background layer of faded, faintly drifting formulas in the maths serif (PROMPTS.md
// Prompt 1). aria-hidden: it is texture, not content. A clear-centre mask keeps the middle empty so
// text on top stays readable. density "hero" is the dense landing-hero set; "subtle" is the quieter
// signed-in set. The drift and the static reduced-motion fallback live in globals.css (.fl-formula).

type Density = "hero" | "subtle";

type Formula = {
  content: ReactNode;
  left: string;
  top: string;
  size: number;
  opacity: number;
  primary?: boolean;
  delay?: number;
};

// Positions, sizes and opacities copied from design-reference/01-landing.html.
const HERO: Formula[] = [
  { content: "y = mx + c", left: "6%", top: "6%", size: 26, opacity: 0.16 },
  { content: "sin²θ + cos²θ = 1", left: "22%", top: "16%", size: 20, opacity: 0.12, delay: -3 },
  {
    content: "dy/dx = 2x",
    left: "70%",
    top: "5%",
    size: 28,
    opacity: 0.15,
    primary: true,
    delay: -6,
  },
  { content: "A = πr²", left: "84%", top: "19%", size: 19, opacity: 0.13 },
  {
    content: "x = (−b ± √(b² − 4ac)) / 2a",
    left: "3%",
    top: "31%",
    size: 22,
    opacity: 0.13,
    delay: -2,
  },
  { content: "∫ x² dx = x³⁄3 + C", left: "80%", top: "35%", size: 24, opacity: 0.14, delay: -8 },
  {
    content: "a² + b² = c²",
    left: "9%",
    top: "50%",
    size: 30,
    opacity: 0.11,
    primary: true,
    delay: -5,
  },
  { content: "v = u + at", left: "86%", top: "52%", size: 20, opacity: 0.13, delay: -1 },
  {
    content: "m = (y₂ − y₁)/(x₂ − x₁)",
    left: "2%",
    top: "69%",
    size: 19,
    opacity: 0.12,
    delay: -7,
  },
  {
    content: (
      <>
        e<sup>iπ</sup> + 1 = 0
      </>
    ),
    left: "83%",
    top: "70%",
    size: 26,
    opacity: 0.12,
    delay: -4,
  },
  { content: "tan θ = opp ⁄ adj", left: "14%", top: "86%", size: 22, opacity: 0.11, delay: -9 },
  {
    content: "d⁄dx (xⁿ) = nxⁿ⁻¹",
    left: "74%",
    top: "88%",
    size: 20,
    opacity: 0.12,
    primary: true,
    delay: -2,
  },
];

// The lighter signed-in set (design-reference/03-home-ask.html), with gentle staggered drift added.
const SUBTLE: Formula[] = [
  { content: "y = mx + c", left: "7%", top: "16%", size: 22, opacity: 0.09 },
  { content: "dy/dx = 2x", left: "80%", top: "14%", size: 24, opacity: 0.09, delay: -4 },
  { content: "A = πr²", left: "84%", top: "34%", size: 18, opacity: 0.07, delay: -7 },
  { content: "a² + b² = c²", left: "4%", top: "38%", size: 18, opacity: 0.07, delay: -2 },
];

// Radial masks that keep the centre clear (copied from 01-landing.html; softer for the subtle set).
const MASK: Record<Density, string> = {
  hero: "radial-gradient(ellipse 55% 45% at 50% 32%, transparent 35%, #000 85%)",
  subtle: "radial-gradient(ellipse 60% 55% at 50% 40%, transparent 30%, #000 92%)",
};

export function FormulaField({
  density = "hero",
  className = "",
}: {
  density?: Density;
  className?: string;
}) {
  const items = density === "hero" ? HERO : SUBTLE;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        color: "var(--text)",
        WebkitMaskImage: MASK[density],
        maskImage: MASK[density],
      }}
    >
      {items.map((f, i) => {
        const style: CSSProperties = {
          left: f.left,
          top: f.top,
          fontSize: `${f.size}px`,
          opacity: f.opacity,
        };
        if (f.primary) style.color = "var(--primary)";
        if (f.delay) style.animationDelay = `${f.delay}s`;
        return (
          <span key={i} className="fl-formula" style={style}>
            {f.content}
          </span>
        );
      })}
    </div>
  );
}
