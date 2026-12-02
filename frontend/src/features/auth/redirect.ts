import type { Schemas } from "@/lib/api/client";

type User = Schemas["User"];

/** Where to send a user straight after login or register (docs/frontend.md §5.2). A safe internal
 * `next` wins; otherwise admins go to /admin, students who have not done the diagnostic go to
 * /diagnostic, everyone else to /home. The `//` check blocks an open redirect to another site. */
export function destinationAfterAuth(user: User, next: string | null): string {
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  if (user.role === "admin") return "/admin";
  if (!user.diagnostic_complete) return "/diagnostic";
  return "/home";
}
