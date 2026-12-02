"use client";

import Link from "next/link";

import { LinkButton } from "@/components/ui/Button";
import { useMe } from "@/lib/api/hooks/auth";

import { AccountMenu } from "./AccountMenu";

// The right side of the header that depends on login state: while it loads, a spacer keeps the
// layout stable; logged in shows the account menu; logged out shows Log in and Try a lesson.
export function HeaderAuth() {
  const { data: user, isPending } = useMe();

  if (isPending) return <div className="h-11 w-24" aria-hidden="true" />;

  if (user) return <AccountMenu user={user} />;

  return (
    <>
      <Link
        href="/login"
        className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
      >
        Log in
      </Link>
      <LinkButton href="/register">Try a lesson</LinkButton>
    </>
  );
}
