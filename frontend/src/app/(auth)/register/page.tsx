import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthCard } from "@/features/auth/AuthCard";
import { RedirectIfAuthed } from "@/features/auth/RedirectIfAuthed";
import { RegisterForm } from "@/features/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account · FourierLearn" };

export default function RegisterPage() {
  return (
    <Suspense>
      <RedirectIfAuthed />
      <AuthCard
        title="Create your account"
        footer={
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-accent hover:underline">
              Log in
            </Link>
          </>
        }
      >
        <RegisterForm />
      </AuthCard>
    </Suspense>
  );
}
