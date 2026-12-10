import { describe, expect, it } from "vitest";

import { passwordStrength, validateLogin, validateRegister } from "./validation";

describe("validateRegister", () => {
  const ok = { name: "Ada", email: "ada@x.com", password: "longenough" };

  it("passes a valid form", () => expect(validateRegister(ok)).toEqual({}));
  it("rejects an empty name", () =>
    expect(validateRegister({ ...ok, name: " " }).name).toBeTruthy());
  it("rejects a name over 100 chars", () =>
    expect(validateRegister({ ...ok, name: "a".repeat(101) }).name).toBeTruthy());
  it("rejects a bad email", () =>
    expect(validateRegister({ ...ok, email: "nope" }).email).toBeTruthy());
  it("rejects a short password", () =>
    expect(validateRegister({ ...ok, password: "short" }).password).toBeTruthy());
});

describe("validateLogin", () => {
  it("passes a valid form", () =>
    expect(validateLogin({ email: "a@b.c", password: "x" })).toEqual({}));
  it("rejects a bad email", () =>
    expect(validateLogin({ email: "no", password: "x" }).email).toBeTruthy());
  it("rejects an empty password", () =>
    expect(validateLogin({ email: "a@b.c", password: "" }).password).toBeTruthy());
});

describe("passwordStrength", () => {
  it("is 0 and unlabelled when empty", () => {
    expect(passwordStrength("")).toEqual({ score: 0, label: "" });
  });
  it("rates a short simple password weakly", () => {
    expect(passwordStrength("abc").score).toBeLessThanOrEqual(1);
  });
  it("rates a long varied password strongly", () => {
    expect(passwordStrength("Longer1Pass!").score).toBe(4);
  });
});
