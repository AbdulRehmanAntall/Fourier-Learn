import { AdaptsToYou } from "@/features/landing/AdaptsToYou";
import { Hero } from "@/features/landing/Hero";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { LandingCta } from "@/features/landing/LandingCta";
import { LandingFooter } from "@/features/landing/LandingFooter";
import { LandingHeader } from "@/features/landing/LandingHeader";
import { TopicsPreview } from "@/features/landing/TopicsPreview";

// The landing page at "/" (PROMPTS.md Prompt 2). It carries its own header and footer; the shared
// Header/Footer now live on the /topics page so this page can use the redesigned chrome.

export default function LandingPage() {
  return (
    <div className="bg-bg text-ink">
      <LandingHeader />
      <main>
        <Hero />
        <HowItWorks />
        <AdaptsToYou />
        <TopicsPreview />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
