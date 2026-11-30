import { AdaptsToYou } from "@/features/landing/AdaptsToYou";
import { Demo } from "@/features/landing/Demo";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { TopicsPreview } from "@/features/landing/TopicsPreview";

// The landing page at "/". Each section is its own component (docs/frontend.md §5.1).

export default function LandingPage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <AdaptsToYou />
      <TopicsPreview />
      <Demo />
    </>
  );
}
