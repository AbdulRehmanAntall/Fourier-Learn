import type { ReactNode } from "react";

import { RequireAuth } from "@/features/auth/RequireAuth";

// Every student page sits behind the login guard, and until the diagnostic is done it sends the
// student to /diagnostic (docs/frontend.md §5.3). Each page now renders its own header: the redesigned
// home uses the signed-in AppHeader, while the not-yet-redesigned pages render the shared Header.
export default function StudentLayout({ children }: { children: ReactNode }) {
  return <RequireAuth requireDiagnostic>{children}</RequireAuth>;
}
