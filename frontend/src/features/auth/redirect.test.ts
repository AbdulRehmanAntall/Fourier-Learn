import { describe, expect, it } from "vitest";

import { destinationAfterAuth } from "./redirect";

const base = { id: 1, name: "A", email: "a@b.c", diagnostic_complete: true, created_at: "" };
const student = { ...base, role: "student" as const };
const admin = { ...base, role: "admin" as const };

describe("destinationAfterAuth", () => {
  it("follows a safe internal next", () => {
    expect(destinationAfterAuth(student, "/progress")).toBe("/progress");
  });

  it("ignores an external or protocol-relative next (open redirect guard)", () => {
    expect(destinationAfterAuth(student, "https://evil.com")).toBe("/home");
    expect(destinationAfterAuth(student, "//evil.com")).toBe("/home");
  });

  it("sends admins to /admin", () => {
    expect(destinationAfterAuth(admin, null)).toBe("/admin");
  });

  it("sends students without the diagnostic to /diagnostic", () => {
    expect(destinationAfterAuth({ ...student, diagnostic_complete: false }, null)).toBe(
      "/diagnostic",
    );
  });

  it("sends everyone else to /home", () => {
    expect(destinationAfterAuth(student, null)).toBe("/home");
  });
});
