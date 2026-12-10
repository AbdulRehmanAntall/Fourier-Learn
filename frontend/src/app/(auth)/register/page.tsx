import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthSplit } from "@/features/auth/AuthSplit";
import { RedirectIfAuthed } from "@/features/auth/RedirectIfAuthed";
import { RegisterForm } from "@/features/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account · FourierLearn" };

export default function RegisterPage() {
  return (
    <Suspense>
      <RedirectIfAuthed />
      <AuthSplit>
        <div className="flex items-center gap-2 text-[13px] font-medium text-ink-soft">
          <span className="h-1 w-7 rounded-full bg-primary" aria-hidden="true" />
          <span className="h-1 w-7 rounded-full bg-line" aria-hidden="true" />
          <span className="ml-1.5">Step 1 of 2 · then a 2-minute warm-up</span>
        </div>

        <h1 className="mb-1 mt-4 text-[30px] font-bold tracking-[-0.02em] text-ink">
          Create your account
        </h1>
        <p className="text-sm text-ink-soft">
          Already learning with us?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Log in
          </Link>
        </p>

        <div className="mt-6">
          <RegisterForm />
        </div>

        <p className="mt-3 text-xs leading-[1.5] text-ink-soft">
          By continuing you agree to the Terms and Privacy Policy. Your learning signals are only used
          to adapt your lessons.
        </p>
      </AuthSplit>
    </Suspense>
  );
}
