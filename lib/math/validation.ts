import type {
  JsonObject,
  JsonValue,
  LatexValidationRule,
  MatrixValidationRule,
  Question,
  QuestionValidationRule,
  StepValidationRule,
  VectorValidationRule
} from "@/lib/content";

export interface ValidationOutcome {
  correct: boolean;
  feedbackCode?: ValidationFeedbackCode;
  fieldFeedback?: Record<string, string>;
  normalizedAnswer: JsonValue;
  feedback: string;
}

export type ValidationFeedbackCode =
  | "correct"
  | "incorrect"
  | "invalid-format"
  | "invalid-number"
  | "latex-braces"
  | "latex-fraction"
  | "latex-sqrt"
  | "latex-exponent"
  | "interval-format"
  | "inequality-format"
  | "complex-format"
  | "vector-format"
  | "matrix-format"
  | "step-field-error";

type MathScope = Record<string, number>;

const SAMPLE_SCOPES: MathScope[] = [
  { x: -2, y: 3, t: -1 },
  { x: -1, y: 2, t: 0 },
  { x: 0.5, y: -1, t: 1 },
  { x: 2, y: 0.25, t: 3 }
];

export async function validateQuestionAnswer(
  question: Question,
  submittedAnswer: JsonValue
): Promise<ValidationOutcome> {
  return validateAgainstRule(question.validation, submittedAnswer);
}

export async function validateAgainstRule(
  rule: QuestionValidationRule,
  submittedAnswer: JsonValue
): Promise<ValidationOutcome> {
  switch (rule.kind) {
    case "mcq":
      return validateMultipleChoice(rule.correctOptionIds, submittedAnswer);
    case "numeric":
      return validateNumeric(rule.expected, rule.tolerance, submittedAnswer);
    case "latex":
      return validateLatexAnswer(submittedAnswer, rule);
    case "vector":
      return validateVector(rule, submittedAnswer);
    case "matrix":
      return validateMatrix(rule, submittedAnswer);
    case "step-derivation":
      return validateStepDerivation(rule, submittedAnswer);
  }
}

export async function validateLatexAnswer(
  submittedAnswer: JsonValue,
  ruleOrAcceptedLatex: LatexValidationRule | string[],
  requireEquivalentExpression = false,
  answerFormat: LatexValidationRule["answerFormat"] = "expression"
): Promise<ValidationOutcome> {
  const acceptedLatex = Array.isArray(ruleOrAcceptedLatex)
    ? ruleOrAcceptedLatex
    : ruleOrAcceptedLatex.acceptedLatex;
  const requiresEquivalence = Array.isArray(ruleOrAcceptedLatex)
    ? requireEquivalentExpression
    : ruleOrAcceptedLatex.requireEquivalentExpression;
  const expectedFormat = Array.isArray(ruleOrAcceptedLatex)
    ? answerFormat
    : (ruleOrAcceptedLatex.answerFormat ?? "expression");

  if (typeof submittedAnswer !== "string") {
    return fail(submittedAnswer, "Enter a LaTeX expression.", "invalid-format");
  }

  const normalized = normalizeLatexForComparison(submittedAnswer);
  const exact = acceptedLatex.some(
    (accepted) => normalized === normalizeLatexForComparison(accepted)
  );

  if (exact) {
    return pass(submittedAnswer, "Correct.");
  }

  if (
    expectedFormat === "interval" &&
    isEquivalentInterval(submittedAnswer, acceptedLatex)
  ) {
    return pass(submittedAnswer, "Correct.");
  }

  if (
    expectedFormat === "inequality" &&
    isEquivalentInequality(submittedAnswer, acceptedLatex)
  ) {
    return pass(submittedAnswer, "Correct.");
  }

  if (
    expectedFormat === "complex" &&
    isEquivalentComplex(submittedAnswer, acceptedLatex)
  ) {
    return pass(submittedAnswer, "Correct.");
  }

  if (requiresEquivalence) {
    const equivalent = await isEquivalentLatexExpression(
      submittedAnswer,
      acceptedLatex
    );
    if (equivalent) {
      return pass(submittedAnswer, "Correct.");
    }
  }

  const targetedFeedback = latexMistakeFeedback(submittedAnswer);
  if (targetedFeedback) {
    return fail(submittedAnswer, targetedFeedback.message, targetedFeedback.code);
  }

  if (expectedFormat === "interval") {
    return fail(
      submittedAnswer,
      "Use interval notation such as (-\\infty,2] or [1,3)\\cup(4,\\infty).",
      "interval-format"
    );
  }

  if (expectedFormat === "inequality") {
    return fail(
      submittedAnswer,
      "Write the inequality with a clear variable and relation, for example x\\le 2.",
      "inequality-format"
    );
  }

  if (expectedFormat === "complex") {
    return fail(
      submittedAnswer,
      "Write the complex number in Cartesian, polar, or exponential form with i shown clearly.",
      "complex-format"
    );
  }

  return fail(submittedAnswer, "Not quite. Check the algebraic form.", "incorrect");
}

export function normalizeLatexForComparison(latex: string) {
  return latex
    .trim()
    .replace(/\\displaystyle/g, "")
    .replace(/\\left|\\right/g, "")
    .replace(/\\dfrac|\\tfrac/g, "\\frac")
    .replace(/\\leq?/g, "<=")
    .replace(/\u2264/g, "<=")
    .replace(/≤/g, "<=")
    .replace(/\\geq?/g, ">=")
    .replace(/\u2265/g, ">=")
    .replace(/≥/g, ">=")
    .replace(/\\neq/g, "!=")
    .replace(/\\infty/g, "infty")
    .replace(/\\cup/g, "U")
    .replace(/\\cap/g, "n")
    .replace(/\\,/g, "")
    .replace(/\\mathrm\{([^{}]+)\}/g, "$1")
    .replace(/\\operatorname\{([^{}]+)\}/g, "$1")
    .replace(/\\exp/g, "e^")
    .replace(/\s+/g, "")
    .replace(/[{}]/g, "");
}

function isEquivalentInterval(candidate: string, acceptedLatex: string[]) {
  const normalized = normalizeIntervalAnswer(candidate);
  return acceptedLatex.some(
    (accepted) => normalized === normalizeIntervalAnswer(accepted)
  );
}

function normalizeIntervalAnswer(answer: string) {
  return normalizeLatexForComparison(answer)
    .replace(/\\-/g, "-")
    .replace(/infinity/g, "infty")
    .replace(/\u221e/g, "infty")
    .replace(/,/g, ",")
    .replace(/\u222a/g, "U")
    .toLowerCase();
}

function isEquivalentInequality(candidate: string, acceptedLatex: string[]) {
  const normalized = normalizeInequalityAnswer(candidate);
  return acceptedLatex.some(
    (accepted) => normalized === normalizeInequalityAnswer(accepted)
  );
}

function normalizeInequalityAnswer(answer: string) {
  return normalizeLatexForComparison(answer)
    .replace(/\u2264/g, "<=")
    .replace(/\u2265/g, ">=")
    .replace(/=>/g, ">=")
    .replace(/=</g, "<=")
    .toLowerCase();
}

function isEquivalentComplex(candidate: string, acceptedLatex: string[]) {
  const normalized = normalizeComplexAnswer(candidate);
  if (
    acceptedLatex.some((accepted) => normalized === normalizeComplexAnswer(accepted))
  ) {
    return true;
  }

  const candidateCartesian = parseCartesianComplex(candidate);
  if (!candidateCartesian) {
    return false;
  }

  return acceptedLatex.some((accepted) => {
    const expectedCartesian = parseCartesianComplex(accepted);
    return (
      expectedCartesian !== null &&
      closeNumber(candidateCartesian.re, expectedCartesian.re) &&
      closeNumber(candidateCartesian.im, expectedCartesian.im)
    );
  });
}

function normalizeComplexAnswer(answer: string) {
  return normalizeLatexForComparison(answer)
    .replace(/\\mathrm\{i\}/g, "i")
    .replace(/\\operatorname\{cis\}/g, "cis")
    .replace(/j/g, "i")
    .toLowerCase();
}

function parseCartesianComplex(answer: string) {
  const normalized = normalizeComplexAnswer(answer)
    .replace(/\*/g, "")
    .replace(/\u2212/g, "-");
  const match = normalized.match(/^([+-]?\d+(?:\.\d+)?)?([+-]\d+(?:\.\d+)?)i$/);
  if (match) {
    return {
      re: Number(match[1] ?? 0),
      im: Number(match[2])
    };
  }

  const pureImaginary = normalized.match(/^([+-]?\d+(?:\.\d+)?)i$/);
  if (pureImaginary) {
    return { re: 0, im: Number(pureImaginary[1]) };
  }

  const real = Number(normalized);
  return Number.isFinite(real) ? { re: real, im: 0 } : null;
}

export function parseVectorInput(value: JsonValue): number[] | null {
  if (Array.isArray(value) && value.every((entry) => typeof entry === "number")) {
    return value;
  }

  if (typeof value !== "string") {
    return null;
  }

  const cleaned = normalizeStructuredInput(value)
    .replace(/\\langle|\\rangle/g, "")
    .replace(/[()[\]<>]/g, "");
  const entries = cleaned
    .split(/[,;\s]+/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map(Number);

  return entries.length > 0 && entries.every(Number.isFinite) ? entries : null;
}

function validateMultipleChoice(
  correctOptionIds: string[],
  submittedAnswer: JsonValue
) {
  const selected =
    typeof submittedAnswer === "string"
      ? [submittedAnswer]
      : Array.isArray(submittedAnswer) &&
          submittedAnswer.every((entry) => typeof entry === "string")
        ? submittedAnswer
        : [];
  const normalizedSelected = [...selected].sort();
  const normalizedCorrect = [...correctOptionIds].sort();
  const correct =
    normalizedSelected.length === normalizedCorrect.length &&
    normalizedSelected.every((value, index) => value === normalizedCorrect[index]);

  return correct
    ? pass(selected, "Correct.")
    : fail(selected, "Choose the strongest option.", "incorrect");
}

function validateNumeric(
  expected: number,
  tolerance: number,
  submittedAnswer: JsonValue
) {
  const numeric =
    typeof submittedAnswer === "number"
      ? submittedAnswer
      : typeof submittedAnswer === "string"
        ? Number(submittedAnswer)
        : Number.NaN;

  if (!Number.isFinite(numeric)) {
    return fail(submittedAnswer, "Enter a number.", "invalid-number");
  }

  return Math.abs(numeric - expected) <= tolerance
    ? pass(numeric, "Correct.")
    : fail(numeric, "The value is outside the accepted tolerance.", "incorrect");
}

function validateVector(rule: VectorValidationRule, submittedAnswer: JsonValue) {
  const vector = parseVectorInput(submittedAnswer);
  if (!vector) {
    return fail(
      submittedAnswer,
      "Enter vector components separated by commas.",
      "vector-format"
    );
  }

  const correct =
    vector.length === rule.expected.length &&
    vector.every(
      (value, index) => Math.abs(value - (rule.expected[index] ?? 0)) <= rule.tolerance
    );

  return correct
    ? pass(vector, "Correct.")
    : fail(vector, "One or more components are off.", "incorrect");
}

function validateMatrix(rule: MatrixValidationRule, submittedAnswer: JsonValue) {
  const matrix = parseMatrixInput(submittedAnswer);
  if (!matrix) {
    return fail(
      submittedAnswer,
      "Enter rows separated by semicolons.",
      "matrix-format"
    );
  }

  const correct =
    matrix.length === rule.expected.length &&
    matrix.every((row, rowIndex) => {
      const expectedRow = rule.expected[rowIndex];
      return (
        expectedRow !== undefined &&
        row.length === expectedRow.length &&
        row.every((value, columnIndex) => {
          const expectedValue = expectedRow[columnIndex];
          return (
            expectedValue !== undefined &&
            Math.abs(value - expectedValue) <= rule.tolerance
          );
        })
      );
    });

  return correct
    ? pass(matrix, "Correct.")
    : fail(matrix, "One or more matrix entries are off.", "incorrect");
}

function validateStepDerivation(rule: StepValidationRule, submittedAnswer: JsonValue) {
  if (!isJsonObject(submittedAnswer)) {
    return fail(submittedAnswer, "Fill each derivation step.", "step-field-error");
  }

  const fieldFeedback: Record<string, string> = {};
  const allCorrect = rule.steps.every((step) => {
    const value = submittedAnswer[step.id];
    const correct =
      typeof value === "string" &&
      step.acceptedLatex.some(
        (accepted) =>
          normalizeLatexForComparison(value) === normalizeLatexForComparison(accepted)
      );

    if (!correct) {
      fieldFeedback[step.id] = step.hintMarkdown ?? "Check this derivation step.";
    }

    return correct;
  });

  return allCorrect
    ? pass(submittedAnswer, "Correct.")
    : fail(
        submittedAnswer,
        "At least one derivation step needs revision.",
        "step-field-error",
        fieldFeedback
      );
}

async function isEquivalentLatexExpression(
  candidateLatex: string,
  acceptedLatex: string[]
) {
  const candidate = latexToMathExpression(candidateLatex);
  const { evaluate, simplify } = await import("mathjs");

  for (const accepted of acceptedLatex) {
    const expected = latexToMathExpression(accepted);

    try {
      if (simplify(`(${candidate}) - (${expected})`).toString() === "0") {
        return true;
      }

      const samplesMatch = SAMPLE_SCOPES.every((scope) => {
        const candidateValue = evaluate(candidate, scope);
        const expectedValue = evaluate(expected, scope);
        return closeNumber(candidateValue, expectedValue);
      });

      if (samplesMatch) {
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

function latexToMathExpression(latex: string) {
  return replaceLatexWrappers(latex)
    .replace(/\\left|\\right/g, "")
    .replace(/\\cdot|\\times/g, "*")
    .replace(/\\pi/g, "pi")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\ln/g, "log")
    .replace(/\\log/g, "log")
    .replace(/\\exp/g, "exp")
    .replace(/\\mathrm\{([^{}]+)\}/g, "$1")
    .replace(/\\operatorname\{([^{}]+)\}/g, "$1")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, "");
}

function replaceLatexWrappers(latex: string) {
  let next = latex;
  let previous = "";

  while (next !== previous) {
    previous = next;
    next = next
      .replace(/\\(?:dfrac|tfrac|frac)\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))")
      .replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)");
  }

  return next;
}

function parseMatrixInput(value: JsonValue): number[][] | null {
  if (
    Array.isArray(value) &&
    value.every(
      (row) => Array.isArray(row) && row.every((entry) => typeof entry === "number")
    )
  ) {
    return value;
  }

  if (typeof value !== "string") {
    return null;
  }

  const normalized = normalizeStructuredInput(value)
    .replace(/\]\s*,\s*\[/g, ";")
    .replace(/^\s*\[\s*\[?/, "")
    .replace(/\]?\s*\]\s*$/, "");
  const rows = normalized
    .split(/[;\n]+/)
    .map((row) => parseVectorInput(row))
    .filter((row): row is number[] => row !== null);

  return rows.length > 0 ? rows : null;
}

function normalizeStructuredInput(value: string) {
  return value
    .replace(/\\begin\{(?:p|b|B|v|V)?matrix\}/g, "")
    .replace(/\\end\{(?:p|b|B|v|V)?matrix\}/g, "")
    .replace(/\\left|\\right/g, "")
    .replace(/\\\\/g, ";")
    .replace(/&/g, ",");
}

function latexMistakeFeedback(
  answer: string
): { code: ValidationFeedbackCode; message: string } | null {
  const openBraces = [...answer].filter((character) => character === "{").length;
  const closeBraces = [...answer].filter((character) => character === "}").length;

  if (openBraces !== closeBraces) {
    return {
      code: "latex-braces",
      message: "Check your braces: every { needs a matching }."
    };
  }

  if (/(^|[^\\])frac\{/.test(answer)) {
    return {
      code: "latex-fraction",
      message: "Start fractions with \\frac{numerator}{denominator}."
    };
  }

  if (/\\frac(?!\{)/.test(answer)) {
    return {
      code: "latex-fraction",
      message: "Use braces after \\frac, for example \\frac{x+1}{2}."
    };
  }

  if (/\\sqrt(?!\{)/.test(answer)) {
    return {
      code: "latex-sqrt",
      message: "Use braces after \\sqrt, for example \\sqrt{x+1}."
    };
  }

  if (/\^[A-Za-z0-9]{2,}/.test(answer)) {
    return {
      code: "latex-exponent",
      message: "Wrap multi-character exponents in braces, for example x^{10}."
    };
  }

  return null;
}

function closeNumber(left: unknown, right: unknown) {
  return (
    typeof left === "number" &&
    typeof right === "number" &&
    Number.isFinite(left) &&
    Number.isFinite(right) &&
    Math.abs(left - right) <= 1e-8
  );
}

function isJsonObject(value: JsonValue): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pass(normalizedAnswer: JsonValue, feedback: string): ValidationOutcome {
  return { correct: true, normalizedAnswer, feedback, feedbackCode: "correct" };
}

function fail(
  normalizedAnswer: JsonValue,
  feedback: string,
  feedbackCode: ValidationFeedbackCode,
  fieldFeedback?: Record<string, string>
): ValidationOutcome {
  return { correct: false, normalizedAnswer, feedback, feedbackCode, fieldFeedback };
}
