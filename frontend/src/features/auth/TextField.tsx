import type { InputHTMLAttributes } from "react";

// A labelled text input with an inline error, styled with the redesign tokens (PROMPTS.md Prompt 3).
// Shared by the login and register forms. 44px tall, 12px radius, with a 2px primary focus outline;
// the error id is wired to aria-describedby so screen readers announce it.

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

export function TextField({ id, label, error, className = "", ...props }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-11 w-full rounded-12 border bg-surface px-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-soft focus:outline-2 focus:outline-offset-1 focus:outline-primary ${
          error ? "border-danger" : "border-line-strong"
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
