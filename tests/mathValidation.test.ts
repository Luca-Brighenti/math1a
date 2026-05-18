import { describe, expect, it } from "vitest";
import type { QuestionValidationRule } from "@/lib/content";
import { validateAgainstRule, validateLatexAnswer } from "@/lib/math/validation";

describe("math validation", () => {
  it("checks numeric answers inside tolerance", async () => {
    const rule: QuestionValidationRule = {
      kind: "numeric",
      expected: 5,
      tolerance: 0.01
    };

    await expect(validateAgainstRule(rule, "5.005")).resolves.toMatchObject({
      correct: true,
      normalizedAnswer: 5.005
    });
    await expect(validateAgainstRule(rule, "5.2")).resolves.toMatchObject({
      correct: false
    });
  });

  it("checks vector component answers", async () => {
    const rule: QuestionValidationRule = {
      kind: "vector",
      expected: [5, -1, -5],
      tolerance: 0.001
    };

    await expect(validateAgainstRule(rule, "5, -1, -5")).resolves.toMatchObject({
      correct: true,
      normalizedAnswer: [5, -1, -5]
    });
  });

  it("accepts exact and equivalent LaTeX forms", async () => {
    await expect(validateLatexAnswer("2\\cdot x", ["2x"], true)).resolves.toMatchObject(
      {
        correct: true
      }
    );

    await expect(
      validateLatexAnswer("\\frac{x^2-1}{x-1}", ["x+1"], true)
    ).resolves.toMatchObject({
      correct: true
    });
  });

  it("checks multiple-choice selections", async () => {
    const rule: QuestionValidationRule = {
      kind: "mcq",
      correctOptionIds: ["option-b"]
    };

    await expect(validateAgainstRule(rule, "option-b")).resolves.toMatchObject({
      correct: true
    });
  });
});
