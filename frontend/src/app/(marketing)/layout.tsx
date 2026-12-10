import type { ReactNode } from "react";

// The public route group (landing, topics). Each page now provides its own header and footer: the
// redesigned landing (PROMPTS.md Prompt 2) has bespoke chrome, while /topics keeps the shared Header
// and Footer by rendering them itself. The group's name in parentheses does not appear in the URL.

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
