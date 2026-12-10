// The faint graph-paper grid behind hero and feature sections (PROMPTS.md Prompt 1). An absolutely
// positioned, decorative fill of 40px squares in --grid-line. Pass a CSS mask-image string to fade
// it (for example a radial clear centre, or a top-to-bottom fade). aria-hidden: it carries no
// meaning. The parent must be positioned.

export function GraphPaper({
  className = "",
  mask,
  size = 40,
}: {
  className?: string;
  mask?: string;
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(var(--grid-line) 1px, transparent 1px)," +
          "linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    />
  );
}
