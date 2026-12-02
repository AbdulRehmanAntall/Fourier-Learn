"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { ApiError } from "@/lib/api/client";
import { useRegister } from "@/lib/api/hooks/auth";

import { destinationAfterAuth } from "./redirect";
import { validateRegister, type FieldErrors } from "./validation";

export function RegisterForm() {
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const register = useRegister();
  const router = useRouter();
  const next = useSearchParams().get("next");

  function set(k: keyof typeof f) {
    return (e: ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateRegister(f);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      const user = await register.mutateAsync({
        name: f.name.trim(),
        email: f.email,
        password: f.password,
      });
      router.replace(destinationAfterAuth(user, next));
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setErrors({ email: "An account with this email already exists." });
      } else {
        setErrors({
          form: err instanceof ApiError ? err.message : "Something went wrong. Please try again.",
        });
      }
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Field id="name" label="Name" error={errors.name}>
        <Input
          id="name"
          value={f.name}
          onChange={set("name")}
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>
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
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
      </Field>
      <Field id="confirm" label="Confirm password" error={errors.confirm}>
        <Input
          id="confirm"
          type="password"
          value={f.confirm}
          onChange={set("confirm")}
          autoComplete="new-password"
          aria-invalid={!!errors.confirm}
          aria-describedby={errors.confirm ? "confirm-error" : undefined}
        />
      </Field>
      {errors.form && (
        <p role="alert" className="text-sm text-danger">
          {errors.form}
        </p>
      )}
      <Button type="submit" size="lg" disabled={register.isPending}>
        {register.isPending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
