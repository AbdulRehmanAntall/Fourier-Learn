export type RegisterFields = { name: string; email: string; password: string; confirm: string };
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
  if (f.confirm !== f.password) e.confirm = "Passwords do not match.";
  return e;
}

export function validateLogin(f: LoginFields): FieldErrors {
  const e: FieldErrors = {};
  if (!EMAIL.test(f.email)) e.email = "Enter a valid email address.";
  if (!f.password) e.password = "Enter your password.";
  return e;
}
