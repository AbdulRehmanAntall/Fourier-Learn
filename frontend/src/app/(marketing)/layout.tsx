import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

// Wraps the public pages (landing, topics) with the shared header and footer. The player routes
// under /lessons are outside this group, so they keep their own chrome. The route group's name in
// parentheses doesn't appear in the URL, so the landing page is still "/".

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
