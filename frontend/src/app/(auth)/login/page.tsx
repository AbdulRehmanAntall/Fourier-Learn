import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthCard } from "@/features/auth/AuthCard";
import { LoginForm } from "@/features/auth/LoginForm";
import { RedirectIfAuthed } from "@/features/auth/RedirectIfAuthed";

export const metadata: Metadata = { title: "Log in · FourierLearn" };

export default function LoginPage() {
  return (
    <Suspense>
      <RedirectIfAuthed />
      <AuthCard
        title="Log in"
        footer={
          <>
            New here?{" "}
            <Link href="/register" className="font-medium text-accent hover:underline">
              Create an account
            </Link>
          </>
        }
      >
        <LoginForm />
      </AuthCard>
    </Suspense>
  );
}
