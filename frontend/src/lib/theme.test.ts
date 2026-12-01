import { describe, expect, it } from "vitest";

import { resolveTheme } from "./theme";

describe("resolveTheme", () => {
  it("is dark only when the stored value is exactly 'dark'", () => {
    expect(resolveTheme("dark")).toBe("dark");
  });

  it("defaults to light for an explicit light choice", () => {
    expect(resolveTheme("light")).toBe("light");
  });

  it("defaults to light when nothing is stored", () => {
    expect(resolveTheme(null)).toBe("light");
  });

  it("defaults to light for an unexpected value", () => {
    expect(resolveTheme("DARK")).toBe("light");
    expect(resolveTheme("system")).toBe("light");
    expect(resolveTheme("")).toBe("light");
  });
});
