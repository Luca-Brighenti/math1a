import { describe, expect, it } from "vitest";
import type { QuestionValidationRule } from "@/lib/content";
import {
  parseVectorInput,
  validateAgainstRule,
  validateLatexAnswer
} from "@/lib/math/validation";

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
    await expect(validateAgainstRule(rule, "sqrt(25)")).resolves.toMatchObject({
      correct: true,
      normalizedAnswer: 5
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
    expect(parseVectorInput("<5,-1,-5>")).toEqual([5, -1, -5]);
    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["(5,-1,-5)"],
          requireEquivalentExpression: false
        },
        "<5,-1,-5>"
      )
    ).resolves.toMatchObject({ correct: true });
  });

  it("checks matrix answers in row and Maple column notation", async () => {
    const rule: QuestionValidationRule = {
      kind: "matrix",
      expected: [
        [1, 0],
        [0, 1]
      ],
      tolerance: 0.001
    };

    await expect(validateAgainstRule(rule, "1,0;0,1")).resolves.toMatchObject({
      correct: true,
      normalizedAnswer: [
        [1, 0],
        [0, 1]
      ]
    });
    await expect(validateAgainstRule(rule, "<<1,0>|<0,1>>")).resolves.toMatchObject({
      correct: true
    });
    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}"],
          requireEquivalentExpression: false
        },
        "<<1,0>|<0,1>>"
      )
    ).resolves.toMatchObject({ correct: true });
  });

  it("accepts exact and equivalent Maple-style forms", async () => {
    await expect(validateLatexAnswer("2\\cdot x", ["2x"], true)).resolves.toMatchObject(
      {
        correct: true
      }
    );

    await expect(
      validateLatexAnswer("(x^2-1)/(x-1)", ["x+1"], true)
    ).resolves.toMatchObject({
      correct: true
    });
    await expect(
      validateLatexAnswer("x\\le 2", ["x\\leq 2"], false)
    ).resolves.toMatchObject({
      correct: true
    });
    await expect(
      validateLatexAnswer("(0,\\infty)", ["(0,\\infty)"], false)
    ).resolves.toMatchObject({
      correct: true
    });
  });

  it("returns targeted Maple-style mistake feedback", async () => {
    await expect(
      validateLatexAnswer("frac{x}{2}", ["\\frac{x}{2}"], false)
    ).resolves.toMatchObject({
      correct: false,
      feedbackCode: "input-fraction",
      feedback: "Use calculator-style division, for example (x+1)/(2)."
    });
  });

  it("checks interval, inequality, and complex LaTeX formats", async () => {
    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["(-\\infty,2]"],
          answerFormat: "interval",
          requireEquivalentExpression: false
        },
        "(-\\infty,2]"
      )
    ).resolves.toMatchObject({ correct: true });

    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["\\sqrt{29}"],
          requireEquivalentExpression: false
        },
        "sqrt(29)"
      )
    ).resolves.toMatchObject({ correct: true });

    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["x\\leq 2"],
          answerFormat: "inequality",
          requireEquivalentExpression: false
        },
        "x\\le 2"
      )
    ).resolves.toMatchObject({ correct: true });

    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["3+4i"],
          answerFormat: "complex",
          requireEquivalentExpression: false
        },
        "3+4i"
      )
    ).resolves.toMatchObject({ correct: true });

    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["i"],
          answerFormat: "complex",
          requireEquivalentExpression: false
        },
        "exp(i*pi/2)"
      )
    ).resolves.toMatchObject({ correct: true });

    await expect(
      validateAgainstRule(
        {
          kind: "latex",
          acceptedLatex: ["3+i"],
          answerFormat: "complex",
          requireEquivalentExpression: false
        },
        "3+1i"
      )
    ).resolves.toMatchObject({ correct: true });
  });

  it("checks step-derivation answer maps", async () => {
    const rule: QuestionValidationRule = {
      kind: "step-derivation",
      steps: [
        {
          id: "step-1",
          promptMarkdown: "Differentiate x^2.",
          acceptedLatex: ["2x"]
        },
        {
          id: "step-2",
          promptMarkdown: "State the conclusion.",
          acceptedLatex: ["f'(x)=2x"]
        }
      ]
    };

    await expect(
      validateAgainstRule(rule, { "step-1": "2x", "step-2": "f'(x)=2x" })
    ).resolves.toMatchObject({
      correct: true
    });

    await expect(
      validateAgainstRule(rule, { "step-1": "x", "step-2": "f'(x)=2x" })
    ).resolves.toMatchObject({
      correct: false,
      feedbackCode: "step-field-error",
      fieldFeedback: { "step-1": "Check this derivation step." }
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
