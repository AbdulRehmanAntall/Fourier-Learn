import type { ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { RequireAuth } from "@/features/auth/RequireAuth";

// Every student page sits behind the login guard. The "diagnostic must be done" sub-rule is added
// in the diagnostic feature, once /diagnostic exists to send people to (docs/frontend.md §5).
export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <Header />
      <main className="flex-1">{children}</main>
    </RequireAuth>
  );
}
