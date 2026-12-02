"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { ApiError } from "@/lib/api/client";
import { useLogin } from "@/lib/api/hooks/auth";

import { destinationAfterAuth } from "./redirect";
import { validateLogin, type FieldErrors } from "./validation";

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
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Field id="email" label="Email" error={errors.email}>
        <Input
          id="email"
          type="email"
          value={f.email}
          onChange={set("email")}
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>
      <Field id="password" label="Password" error={errors.password}>
        <Input
          id="password"
          type="password"
          value={f.password}
          onChange={set("password")}
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
      </Field>
      {errors.form && (
        <p role="alert" className="text-sm text-danger">
          {errors.form}
        </p>
      )}
      <Button type="submit" size="lg" disabled={login.isPending}>
        {login.isPending ? "Signing in..." : "Log in"}
      </Button>
    </form>
  );
}
