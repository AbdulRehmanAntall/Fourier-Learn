import { describe, expect, it } from "vitest";

import { validateLogin, validateRegister } from "./validation";

describe("validateRegister", () => {
  const ok = { name: "Ada", email: "ada@x.com", password: "longenough", confirm: "longenough" };

  it("passes a valid form", () => expect(validateRegister(ok)).toEqual({}));
  it("rejects an empty name", () =>
    expect(validateRegister({ ...ok, name: " " }).name).toBeTruthy());
  it("rejects a name over 100 chars", () =>
    expect(validateRegister({ ...ok, name: "a".repeat(101) }).name).toBeTruthy());
  it("rejects a bad email", () =>
    expect(validateRegister({ ...ok, email: "nope" }).email).toBeTruthy());
  it("rejects a short password", () =>
    expect(validateRegister({ ...ok, password: "short", confirm: "short" }).password).toBeTruthy());
  it("rejects a mismatched confirm", () =>
    expect(validateRegister({ ...ok, confirm: "different" }).confirm).toBeTruthy());
});

describe("validateLogin", () => {
  it("passes a valid form", () =>
    expect(validateLogin({ email: "a@b.c", password: "x" })).toEqual({}));
  it("rejects a bad email", () =>
    expect(validateLogin({ email: "no", password: "x" }).email).toBeTruthy());
  it("rejects an empty password", () =>
    expect(validateLogin({ email: "a@b.c", password: "" }).password).toBeTruthy());
});
