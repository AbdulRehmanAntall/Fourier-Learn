import { describe, expect, it } from "vitest";

import { formatDate } from "./format";

describe("formatDate", () => {
  it("formats an ISO date as day month year", () => {
    expect(formatDate("2026-12-05T10:30:00Z")).toBe("5 Dec 2026");
  });

  it("handles January and single-digit days", () => {
    expect(formatDate("2025-01-01T00:00:00Z")).toBe("1 Jan 2025");
  });
});
