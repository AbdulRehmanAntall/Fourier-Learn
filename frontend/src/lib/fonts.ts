// The three typefaces for the redesign (PROMPTS.md Prompt 1), loaded with next/font/google so they
// are self-hosted and have no layout shift. Each is exposed as a CSS variable, wired into Tailwind
// in globals.css (@theme) as font-sans / font-display / font-math.
//
//   --font-sans     Inter            all UI text
//   --font-display  Instrument Serif accent words in headings (the italic "see.")
//   --font-math     STIX Two Text    anything that is maths: formulas, coordinates, answer options
import { Inter, Instrument_Serif, STIX_Two_Text } from "next/font/google";

// Inter is a variable font, so one import covers weights 400 to 700.
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Instrument Serif ships a single weight (400) with a true italic.
export const fontDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// STIX Two Text is a variable maths serif; we use its regular and italic.
export const fontMath = STIX_Two_Text({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-math",
  display: "swap",
});

// All three variable-class names, to drop onto <html> in the root layout.
export const fontVariables = `${fontSans.variable} ${fontDisplay.variable} ${fontMath.variable}`;
