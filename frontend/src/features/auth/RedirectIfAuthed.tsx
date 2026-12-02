"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useMe } from "@/lib/api/hooks/auth";

import { destinationAfterAuth } from "./redirect";

// On the login/register pages: if you are already logged in, go to where you would land after
// auth instead of showing the form again (docs/frontend.md §5.2).
export function RedirectIfAuthed() {
  const { data: user } = useMe();
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    if (user) router.replace(destinationAfterAuth(user, params.get("next")));
  }, [user, router, params]);

  return null;
}
