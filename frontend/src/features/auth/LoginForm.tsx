"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { ApiError } from "@/lib/api/client";
import { useLogin } from "@/lib/api/hooks/auth";

import { destinationAfterAuth } from "./redirect";
import { TextField } from "./TextField";
import { validateLogin, type FieldErrors } from "./validation";

// The redesigned log-in form (PROMPTS.md Prompt 3). Same auth call, redirect and error handling as
// before; only the styling changed. No "Forgot password?" link because there is no reset flow yet.

export function LoginForm() {
  const [f, setF] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const login = useLogin();
  const router = useRouter();
  const next = useSearchParams().get("next");

  function set(k: keyof typeof f) {
    return (e: ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateLogin(f);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      const user = await login.mutateAsync(f);
      router.replace(destinationAfterAuth(user, next));
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setErrors({ form: "Incorrect email or password." });
      } else if (err instanceof ApiError && err.status === 403) {
        setErrors({ form: "This account has been disabled." });
      } else {
        setErrors({ form: "Something went wrong. Please try again." });
      }
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3.5">
      <TextField
        id="email"
        label="Email"
        type="email"
        value={f.email}
        onChange={set("email")}
        autoComplete="email"
        error={errors.email}
      />
      <TextField
        id="password"
        label="Password"
        type="password"
        value={f.password}
        onChange={set("password")}
        autoComplete="current-password"
        error={errors.password}
      />

      {errors.form && (
        <p role="alert" className="text-sm text-danger">
          {errors.form}
        </p>
      )}

      <button
        type="submit"
        disabled={login.isPending}
        className="mt-2 flex h-12 items-center justify-center gap-2 rounded-12 bg-primary font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-60"
      >
        {login.isPending ? "Signing in..." : "Log in"}
      </button>
    </form>
  );
}
