"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { ApiError } from "@/lib/api/client";
import { useRegister } from "@/lib/api/hooks/auth";

import { destinationAfterAuth } from "./redirect";
import { TextField } from "./TextField";
import { passwordStrength, validateRegister, type FieldErrors } from "./validation";

// The redesigned sign-up form (PROMPTS.md Prompt 3). Same auth call and redirect as before; the
// design drops the confirm-password field in favour of a strength meter, and adds a "What are you
// studying?" choice that is kept in the UI only (see the TODO) because the backend has no field yet.

type Studying = "olevel" | "additional";

const STUDYING: { key: Studying; label: string }[] = [
  { key: "olevel", label: "O-Level Maths" },
  { key: "additional", label: "Additional Maths" },
];

export function RegisterForm() {
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [studying, setStudying] = useState<Studying>("olevel");
  const [errors, setErrors] = useState<FieldErrors>({});
  const register = useRegister();
  const router = useRouter();
  const next = useSearchParams().get("next");

  const strength = passwordStrength(f.password);

  function set(k: keyof typeof f) {
    return (e: ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateRegister(f);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    try {
      // TODO(redesign): send `studying` once RegisterRequest accepts a study-level field. For now the
      // choice stays in the UI and nothing about it is stored.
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
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3.5">
      <TextField
        id="name"
        label="Full name"
        value={f.name}
        onChange={set("name")}
        autoComplete="name"
        error={errors.name}
      />
      <TextField
        id="email"
        label="Email"
        type="email"
        value={f.email}
        onChange={set("email")}
        autoComplete="email"
        error={errors.email}
      />
      <div>
        <TextField
          id="password"
          label="Password"
          type="password"
          value={f.password}
          onChange={set("password")}
          autoComplete="new-password"
          error={errors.password}
        />
        {f.password.length > 0 && (
          <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full ${i <= strength.score ? "bg-primary" : "bg-line"}`}
              />
            ))}
            <span className="ml-1.5 text-xs text-ink-soft">{strength.label}</span>
          </div>
        )}
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-2 p-0 text-sm font-medium text-ink">What are you studying?</legend>
        <div className="grid grid-cols-2 gap-2">
          {STUDYING.map(({ key, label }) => {
            const active = studying === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setStudying(key)}
                className={`h-11 rounded-12 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? "border-2 border-primary bg-primary-soft font-semibold text-primary-hover"
                    : "border border-line-strong bg-surface font-medium text-ink-2 hover:bg-surface-sunken"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {errors.form && (
        <p role="alert" className="text-sm text-danger">
          {errors.form}
        </p>
      )}

      <button
        type="submit"
        disabled={register.isPending}
        className="mt-2 flex h-12 items-center justify-center gap-2 rounded-12 bg-primary font-semibold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-60"
      >
        {register.isPending ? (
          "Creating account..."
        ) : (
          <>
            Create account
            <ArrowRight />
          </>
        )}
      </button>
    </form>
  );
}

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
