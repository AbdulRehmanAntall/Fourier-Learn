import type { ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { RequireAuth } from "@/features/auth/RequireAuth";

// Every student page sits behind the login guard, and until the diagnostic is done it sends the
// student to /diagnostic (docs/frontend.md §5.3). The /diagnostic page is the one exception, handled
// inside RequireAuth.
export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth requireDiagnostic>
      <Header />
      <main className="flex-1">{children}</main>
    </RequireAuth>
  );
}
