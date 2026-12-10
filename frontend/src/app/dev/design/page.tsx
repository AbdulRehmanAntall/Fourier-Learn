import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppHeader } from "@/components/ds/AppHeader";
import { Button } from "@/components/ds/Button";
import { Chip } from "@/components/ds/Chip";
import { Epicycles } from "@/components/ds/Epicycles";
import { FormulaField } from "@/components/ds/FormulaField";
import { GraphPaper } from "@/components/ds/GraphPaper";
import { Logo } from "@/components/ds/Logo";

// Temporary preview of the redesign foundation (PROMPTS.md Prompt 1 §5): every shared component and
// token, shown in both themes side by side. URL: /dev/design. Deleted in Prompt 9.
//
// Each column forces its own theme by setting data-theme on a wrapper div (the tokens in globals.css
// key off that attribute on any element, not only <html>), so both themes render at once regardless
// of the global setting. The theme toggles inside the AppHeaders still flip the *global* theme.

export const metadata: Metadata = {
  title: "Design system preview",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: "--bg", cls: "bg-bg" },
  { name: "--surface", cls: "bg-surface" },
  { name: "--surface-sunken", cls: "bg-surface-sunken" },
  { name: "--surface-raised", cls: "bg-surface-raised" },
  { name: "--primary", cls: "bg-primary" },
  { name: "--primary-soft", cls: "bg-primary-soft" },
  { name: "--help", cls: "bg-help" },
  { name: "--help-soft", cls: "bg-help-soft" },
  { name: "--ink-panel", cls: "bg-ink-panel" },
  { name: "--text (ink)", cls: "bg-ink" },
  { name: "--text-2", cls: "bg-ink-2" },
  { name: "--muted", cls: "bg-ink-soft" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{title}</h2>
      {children}
    </section>
  );
}

function Gallery() {
  return (
    <div className="space-y-10">
      <Section title="App header">
        <div className="overflow-hidden rounded-18 border border-line">
          <AppHeader active="learn" streakDays={4} />
        </div>
      </Section>

      <Section title="Logo">
        <div className="flex items-center gap-8">
          <Logo />
          <Logo wordmark={false} />
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="dark">Dark</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="help">I&apos;m lost</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg">
            Large primary
          </Button>
          <Button variant="secondary" size="lg">
            Large secondary
          </Button>
        </div>
      </Section>

      <Section title="Chips">
        <div className="flex flex-wrap items-center gap-2">
          <Chip>Gradient of a straight line</Chip>
          <Chip>The quadratic formula</Chip>
          <Chip selected>Selected concept</Chip>
        </div>
      </Section>

      <Section title="Graph paper">
        <div className="relative h-40 overflow-hidden rounded-18 border border-line bg-surface">
          <GraphPaper />
        </div>
        <div className="relative h-40 overflow-hidden rounded-18 border border-line bg-surface">
          <GraphPaper mask="radial-gradient(ellipse 70% 60% at 50% 50%, transparent 20%, #000 80%)" />
        </div>
      </Section>

      <Section title="Formula field (hero / subtle)">
        <div className="relative h-56 overflow-hidden rounded-18 border border-line bg-bg">
          <FormulaField density="hero" />
          <div className="relative grid h-full place-items-center text-sm text-ink-soft">
            clear centre
          </div>
        </div>
        <div className="relative h-56 overflow-hidden rounded-18 border border-line bg-bg">
          <FormulaField density="subtle" />
          <div className="relative grid h-full place-items-center text-sm text-ink-soft">
            clear centre
          </div>
        </div>
      </Section>

      <Section title="Epicycles (on the always-black video surface)">
        <div className="overflow-hidden rounded-18 border border-line bg-video-bg">
          <div className="aspect-video">
            <Epicycles />
          </div>
        </div>
      </Section>

      <Section title="Type scale">
        <div className="space-y-2">
          <p className="font-sans text-2xl">
            Maths you can <span className="font-display italic text-primary">see.</span>
          </p>
          <p className="font-sans text-base text-ink-2">
            Inter for UI text. Instrument Serif for the italic accent.
          </p>
          <p className="font-math text-xl italic">f(x) = sin x + ⅓ sin 3x + ⅕ sin 5x</p>
          <p className="font-math text-base italic text-ink-2">
            STIX Two Text for formulas, coordinates and answer options.
          </p>
        </div>
      </Section>

      <Section title="Colour tokens">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {SWATCHES.map((s) => (
            <div key={s.name} className="space-y-1">
              <div className={`h-14 rounded-12 border border-line ${s.cls}`} />
              <p className="font-mono text-[11px] text-ink-soft">{s.name}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default function DesignPreviewPage() {
  return (
    <main className="mx-auto w-full max-w-[1400px] px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink">Redesign foundation preview</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Temporary (PROMPTS.md Prompt 1). Light and dark side by side; the toggles flip the global
          theme. Removed in Prompt 9.
        </p>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row">
        <div
          data-theme="light"
          className="min-w-0 flex-1 rounded-24 border border-line bg-bg p-6 text-ink"
        >
          <p className="mb-6 text-sm font-semibold text-ink-soft">Light</p>
          <Gallery />
        </div>
        <div
          data-theme="dark"
          className="min-w-0 flex-1 rounded-24 border border-line bg-bg p-6 text-ink"
        >
          <p className="mb-6 text-sm font-semibold text-ink-soft">Dark</p>
          <Gallery />
        </div>
      </div>
    </main>
  );
}
