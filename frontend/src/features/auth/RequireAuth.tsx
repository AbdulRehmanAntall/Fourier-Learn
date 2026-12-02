"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { useMe } from "@/lib/api/hooks/auth";

// Wraps a private page. While `useMe` loads it shows a quiet placeholder; a logged-out visitor is
// sent to /login with a ?next= so they return here after; `adminOnly` sends non-admins to /home.
// The backend enforces the real rule, so this is only for a good experience (docs/frontend.md §5).
export function RequireAuth({
  children,
  adminOnly = false,
}: {
  children: ReactNode;
  adminOnly?: boolean;
}) {
  const { data: user, isPending } = useMe();
  const router = useRouter();
  const blocked = !isPending && (!user || (adminOnly && user.role !== "admin"));

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      const next = window.location.pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}`);
    } else if (adminOnly && user.role !== "admin") {
      router.replace("/home");
    }
  }, [isPending, user, adminOnly, router]);

  if (isPending || blocked) {
    return (
      <div className="flex flex-1 items-center justify-center py-24 text-sm text-muted-foreground">
        Loading...
      </div>
    );
  }
  return <>{children}</>;
}
