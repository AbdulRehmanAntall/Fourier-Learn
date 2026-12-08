import { describe, expect, it } from "vitest";

import { validateCheckQuestion, validateGlossary } from "./formValidation";

describe("validateGlossary", () => {
  const ok = { concept_id: 1, term: "Gradient", definition: "The slope of a line." };
  it("passes a valid term", () => expect(validateGlossary(ok)).toEqual({}));
  it("requires a concept", () =>
    expect(validateGlossary({ ...ok, concept_id: null }).concept_id).toBeTruthy());
  it("rejects an empty term", () =>
    expect(validateGlossary({ ...ok, term: " " }).term).toBeTruthy());
  it("rejects a term over 60 chars", () =>
    expect(validateGlossary({ ...ok, term: "a".repeat(61) }).term).toBeTruthy());
  it("requires a definition", () =>
    expect(validateGlossary({ ...ok, definition: "" }).definition).toBeTruthy());
});

describe("validateCheckQuestion", () => {
  const mcq = {
    concept_id: 1,
    item_type: "mcq" as const,
    question_text: "2+2?",
    options: ["3", "4"],
    correct_option: "4",
  };
  it("passes a valid mcq", () => expect(validateCheckQuestion(mcq)).toEqual({}));
  it("requires a concept", () =>
    expect(validateCheckQuestion({ ...mcq, concept_id: null }).concept_id).toBeTruthy());
  it("requires the question text", () =>
    expect(validateCheckQuestion({ ...mcq, question_text: " " }).question_text).toBeTruthy());
  it("needs at least two mcq options", () =>
    expect(validateCheckQuestion({ ...mcq, options: ["4"] }).options).toBeTruthy());
  it("rejects more than four mcq options", () =>
    expect(
      validateCheckQuestion({ ...mcq, options: ["1", "2", "3", "4", "5"] }).options,
    ).toBeTruthy());
  it("rejects duplicate options", () =>
    expect(validateCheckQuestion({ ...mcq, options: ["4", "4"] }).options).toBeTruthy());
  it("needs the correct option to be one of the options", () =>
    expect(validateCheckQuestion({ ...mcq, correct_option: "5" }).correct_option).toBeTruthy());
  it("passes a valid true/false", () =>
    expect(
      validateCheckQuestion({
        concept_id: 1,
        item_type: "true_false",
        question_text: "Sky is blue?",
        options: ["True", "False"],
        correct_option: "True",
      }),
    ).toEqual({}));
});
