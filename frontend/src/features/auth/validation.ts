export type RegisterFields = { name: string; email: string; password: string };
export type LoginFields = { email: string; password: string };
export type FieldErrors = Record<string, string>;

// Good enough for a friendly front-end check; the backend is the real validator (docs/frontend.md
// §2 rule 1). The messages are what the field shows.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function validateRegister(f: RegisterFields): FieldErrors {
  const e: FieldErrors = {};
  const name = f.name.trim();
  if (name.length < 1 || name.length > 100) e.name = "Enter your name (1 to 100 characters).";
  if (!EMAIL.test(f.email)) e.email = "Enter a valid email address.";
  if (f.password.length < 8) e.password = "Use at least 8 characters.";
  return e;
}

export function validateLogin(f: LoginFields): FieldErrors {
  const e: FieldErrors = {};
  if (!EMAIL.test(f.email)) e.email = "Enter a valid email address.";
  if (!f.password) e.password = "Enter your password.";
  return e;
}

// A light length-and-variety score for the 4-segment strength meter (PROMPTS.md Prompt 3). It is a
// hint only, never a gate; the password rule is the 8-character minimum above. score 0 means empty.
export type PasswordStrength = { score: 0 | 1 | 2 | 3 | 4; label: string };

const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"] as const;

export function passwordStrength(password: string): PasswordStrength {
  if (!password) return { score: 0, label: "" };

  let variety = 0;
  if (/[a-z]/.test(password)) variety++;
  if (/[A-Z]/.test(password)) variety++;
  if (/[0-9]/.test(password)) variety++;
  if (/[^A-Za-z0-9]/.test(password)) variety++;

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (variety >= 2) score++;
  if (variety >= 3) score++;

  const clamped = Math.min(4, Math.max(1, score)) as 1 | 2 | 3 | 4;
  return { score: clamped, label: STRENGTH_LABELS[clamped] };
}
