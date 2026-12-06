import { describe, expect, it } from "vitest";

import { MAX_QUERY, validateQuery } from "./validation";

describe("validateQuery", () => {
  it("accepts a normal question", () => {
    expect(validateQuery("How do I find the gradient of a line?")).toBeNull();
  });

  it("rejects an empty or whitespace query", () => {
    expect(validateQuery("")).toBeTruthy();
    expect(validateQuery("   ")).toBeTruthy();
  });

  it("accepts exactly the maximum length", () => {
    expect(validateQuery("a".repeat(MAX_QUERY))).toBeNull();
  });

  it("rejects over the maximum length", () => {
    expect(validateQuery("a".repeat(MAX_QUERY + 1))).toBeTruthy();
  });
});
