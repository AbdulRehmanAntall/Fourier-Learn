"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { useMe } from "@/lib/api/hooks/auth";

// Wraps a private page. While `useMe` loads it shows a quiet placeholder; a logged-out visitor is
// sent to /login with a ?next= so they return here after; `adminOnly` sends non-admins to /home;
// `requireDiagnostic` sends a student who has not finished the diagnostic to /diagnostic (but never
// from /diagnostic itself). The backend enforces the real rules, so this is only for a good
// experience (docs/frontend.md §5).
export function RequireAuth({
  children,
  adminOnly = false,
  requireDiagnostic = false,
}: {
  children: ReactNode;
  adminOnly?: boolean;
  requireDiagnostic?: boolean;
}) {
  const { data: user, isPending } = useMe();
  const router = useRouter();
  const pathname = usePathname();

  const needsDiagnostic =
    requireDiagnostic &&
    !!user &&
    user.role !== "admin" &&
    !user.diagnostic_complete &&
    pathname !== "/diagnostic";
  const blocked = !isPending && (!user || (adminOnly && user.role !== "admin") || needsDiagnostic);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      const next = window.location.pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}`);
    } else if (adminOnly && user.role !== "admin") {
      router.replace("/home");
    } else if (needsDiagnostic) {
      router.replace("/diagnostic");
    }
  }, [isPending, user, adminOnly, needsDiagnostic, router]);

  if (isPending || blocked) {
    return (
      <div className="flex flex-1 items-center justify-center py-24 text-sm text-muted-foreground">
        Loading...
      </div>
    );
  }
  return <>{children}</>;
}
