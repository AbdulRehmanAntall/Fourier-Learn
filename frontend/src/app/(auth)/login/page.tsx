import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthSplit } from "@/features/auth/AuthSplit";
import { LoginForm } from "@/features/auth/LoginForm";
import { RedirectIfAuthed } from "@/features/auth/RedirectIfAuthed";

export const metadata: Metadata = { title: "Log in · FourierLearn" };

export default function LoginPage() {
  return (
    <Suspense>
      <RedirectIfAuthed />
      <AuthSplit>
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-ink">Welcome back</h1>
        <p className="mt-1 text-sm text-ink-soft">Pick up where you left off.</p>

        <div className="mt-6">
          <LoginForm />
        </div>

        <p className="mt-6 text-sm text-ink-soft">
          New here?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Create an account
          </Link>
        </p>
      </AuthSplit>
    </Suspense>
  );
}
