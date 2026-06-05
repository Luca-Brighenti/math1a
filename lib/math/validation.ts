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
import { parseMapleMatrixInput } from "./plainInput";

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
  | "input-grouping"
  | "input-fraction"
  | "input-root"
  | "input-exponent"
  | "latex-braces"
  | "latex-fraction"
  | "latex-sqrt"
  | "latex-exponent"
  | "interval-format"
  | "inequality-format"
  | "complex-format"
  | "vector-format"
  | "matrix-format"
  | "binomial-slip"
  | "matrix-determinant"
  | "interval-endpoint"
  | "step-field-error";

type MathScope = Record<string, number>;

// A wide spread of sample points. Four points cannot distinguish
// polynomials of degree >= 4, so the equivalence check below requires a
// larger number of agreeing evaluations before accepting an answer.
const SAMPLE_SCOPES: MathScope[] = [
  { x: -3.1, y: 3, t: -2 },
  { x: -2, y: 3, t: -1 },
  { x: -1.3, y: 2, t: 0 },
  { x: -0.4, y: 2, t: 1 },
  { x: 0.5, y: -1, t: 1 },
  { x: 0.9, y: -1, t: 2 },
  { x: 1.7, y: 0.25, t: 3 },
  { x: 2, y: 0.25, t: 3 },
  { x: 2.6, y: 1.5, t: 4 },
  { x: 3.4, y: -2.5, t: 5 },
  { x: 4.2, y: 0.75, t: 6 },
  { x: 5.3, y: -0.5, t: 7 }
];

// Minimum number of in-domain sample points that must agree before two
// expressions are treated as equivalent by numeric sampling.
const MIN_AGREEING_SAMPLES = 6;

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

/**
 * Validate a LaTeX / calculator-style answer string against a set of accepted
 * forms, escalating from a cheap exact match to format-aware and numeric
 * equivalence checks.
 *
 * The comparison runs in tiers so a correct answer is accepted as early — and
 * as cheaply — as possible:
 *  1. Exact match after {@link normalizeLatexForComparison} (absorbs cosmetic
 *     differences such as `\dfrac` vs `\frac`, `\left(`, and stray spaces).
 *  2. Format-specific structural equivalence for `interval`, `inequality`,
 *     `complex`, and `expression` (vector / matrix) answers.
 *  3. Numeric-sampling equivalence via mathjs — used when the rule requires it,
 *     or as a final check for `expression` answers whose values still agree.
 * If every tier fails, the most specific diagnosable misconception hint is
 * returned (input-format slips, interval-endpoint slips, binomial-expansion
 * slips); otherwise a generic `incorrect` outcome.
 *
 * @param submittedAnswer - The learner's raw answer. Anything that is not a
 *   string is rejected immediately with the `invalid-format` feedback code.
 * @param ruleOrAcceptedLatex - Either a full {@link LatexValidationRule} or a
 *   bare `string[]` of accepted LaTeX forms. The array form is used by tests
 *   and by step-derivation validation.
 * @param requireEquivalentExpression - Only consulted when the array form is
 *   passed; forces the numeric-equivalence tier. Ignored when a rule object is
 *   supplied, since the rule carries its own `requireEquivalentExpression`.
 * @param answerFormat - Only consulted when the array form is passed; the
 *   expected answer shape, defaulting to `"expression"`. Ignored when a rule
 *   object is supplied, since the rule carries its own `answerFormat`.
 * @returns A {@link ValidationOutcome} whose `correct` flag and `feedbackCode`
 *   describe the result, and whose `feedback` carries the most specific hint
 *   available on failure.
 */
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
    return fail(submittedAnswer, "Enter an answer expression.", "invalid-format");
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
    (await isEquivalentComplex(submittedAnswer, acceptedLatex))
  ) {
    return pass(submittedAnswer, "Correct.");
  }

  if (
    expectedFormat === "expression" &&
    isEquivalentStructuredAnswer(submittedAnswer, acceptedLatex)
  ) {
    return pass(submittedAnswer, "Correct.");
  }

  if (requiresEquivalence) {
    const equivalent = await isEquivalentMathExpression(submittedAnswer, acceptedLatex);
    if (equivalent) {
      return pass(submittedAnswer, "Correct.");
    }
  }

  const equivalentPlain = await isEquivalentMathExpression(
    submittedAnswer,
    acceptedLatex
  );
  if (equivalentPlain && expectedFormat === "expression") {
    return pass(submittedAnswer, "Correct.");
  }

  const targetedFeedback = mathInputMistakeFeedback(submittedAnswer);
  if (targetedFeedback) {
    return fail(submittedAnswer, targetedFeedback.message, targetedFeedback.code);
  }

  if (expectedFormat === "interval") {
    const endpointSlip = diagnoseIntervalEndpoints(submittedAnswer, acceptedLatex);
    if (endpointSlip) {
      return fail(submittedAnswer, endpointSlip, "interval-endpoint");
    }
    return fail(
      submittedAnswer,
      "Use interval notation such as (-infinity,2] or [1,3) U (4,infinity).",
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

  const binomialSlip = await diagnoseBinomialSlip(submittedAnswer, acceptedLatex);
  if (binomialSlip) {
    return fail(submittedAnswer, binomialSlip, "binomial-slip");
  }

  return fail(submittedAnswer, "Not quite. Check the algebraic form.", "incorrect");
}

/**
 * Collapse a LaTeX (or calculator-style) string to a canonical form so two
 * answers that *render* identically also *compare* identically under `===`.
 *
 * This is a string-level normaliser, not a math parser: it strips cosmetic
 * markup and unifies interchangeable spellings so the cheap exact-match tier in
 * {@link validateLatexAnswer} does not reject a correct answer over formatting.
 * Among the edge cases it absorbs:
 *  - layout-only wrappers — `\displaystyle`, `\left` / `\right`, `\,` thin
 *    spaces, and every run of whitespace;
 *  - interchangeable fraction commands — `\dfrac` / `\tfrac` fold to `\frac`,
 *    which {@link replaceLatexWrappers} then rewrites to `((a)/(b))`;
 *  - font / styling wrappers — `\mathbf`, `\mathbb`, `\mathrm`, `\text`,
 *    `\operatorname`, `\overrightarrow` are unwrapped to their contents;
 *  - relation spellings — `\le` / `\leq` / `≤` all become `<=` (likewise `>=`),
 *    and `\neq` becomes `!=`;
 *  - symbol spellings — `\infty`, `infinity`, and `inf` all become `infty`;
 *    `\cup` / `\cap` become `U` / `n`;
 *  - leftover grouping braces, dropped last so `x^{2}` and `x^2` match.
 *
 * @param latex - The raw answer or accepted string to canonicalise.
 * @returns A whitespace-free, markup-free string safe for a direct `===`
 *   comparison against another string passed through this same function.
 */
export function normalizeLatexForComparison(latex: string) {
  return replaceLatexWrappers(latex)
    .trim()
    .replace(/\\displaystyle/g, "")
    .replace(/\\left|\\right/g, "")
    .replace(/\\dfrac|\\tfrac/g, "\\frac")
    .replace(/\\mathbf\{([^{}]+)\}/g, "$1")
    .replace(/\\mathbb\{([^{}]+)\}/g, "$1")
    .replace(/\\text\{([^{}]+)\}/g, "$1")
    .replace(/\\overrightarrow\{([^{}]+)\}/g, "$1")
    .replace(/\\leq?/g, "<=")
    .replace(/\u2264/g, "<=")
    .replace(/\\geq?/g, ">=")
    .replace(/\u2265/g, ">=")
    .replace(/\\neq/g, "!=")
    .replace(/\\infty/g, "infty")
    .replace(/\\cup/g, "U")
    .replace(/\\cap/g, "n")
    .replace(/\\,/g, "")
    .replace(/\\mathrm\{([^{}]+)\}/g, "$1")
    .replace(/\\operatorname\{([^{}]+)\}/g, "$1")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\ln/g, "ln")
    .replace(/\\log/g, "log")
    .replace(/\\exp/g, "exp")
    .replace(/\\sqrt\s*([A-Za-z0-9])/g, "sqrt($1)")
    .replace(/\binfinity\b/g, "infty")
    .replace(/\binf\b/g, "infty")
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

async function isEquivalentComplex(candidate: string, acceptedLatex: string[]) {
  const normalized = normalizeComplexAnswer(candidate);
  if (
    acceptedLatex.some((accepted) => normalized === normalizeComplexAnswer(accepted))
  ) {
    return true;
  }

  const candidateCartesian =
    (await evaluateComplexParts(candidate)) ?? parseCartesianComplex(candidate);
  if (!candidateCartesian) {
    return false;
  }

  for (const accepted of acceptedLatex) {
    const expectedCartesian =
      (await evaluateComplexParts(accepted)) ?? parseCartesianComplex(accepted);
    if (
      expectedCartesian !== null &&
      closeNumber(candidateCartesian.re, expectedCartesian.re) &&
      closeNumber(candidateCartesian.im, expectedCartesian.im)
    ) {
      return true;
    }
  }

  return false;
}

function isEquivalentStructuredAnswer(candidate: string, acceptedLatex: string[]) {
  const candidateVector = parseVectorInput(candidate);
  if (candidateVector) {
    return acceptedLatex.some((accepted) => {
      const acceptedVector = parseVectorInput(accepted);
      return (
        acceptedVector !== null &&
        acceptedVector.length === candidateVector.length &&
        acceptedVector.every((value, index) =>
          closeNumber(candidateVector[index], value)
        )
      );
    });
  }

  const candidateMatrix = parseMatrixInput(candidate);
  if (!candidateMatrix) {
    return false;
  }

  return acceptedLatex.some((accepted) => {
    const acceptedMatrix = parseMatrixInput(accepted);
    return (
      acceptedMatrix !== null &&
      acceptedMatrix.length === candidateMatrix.length &&
      acceptedMatrix.every((row, rowIndex) => {
        const candidateRow = candidateMatrix[rowIndex];
        return (
          candidateRow !== undefined &&
          row.length === candidateRow.length &&
          row.every((value, columnIndex) =>
            closeNumber(candidateRow[columnIndex], value)
          )
        );
      })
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
  if (normalized === "i" || normalized === "+i") {
    return { re: 0, im: 1 };
  }

  if (normalized === "-i") {
    return { re: 0, im: -1 };
  }

  const withExplicitUnit = normalized.replace(/([+-])i$/g, "$11i");
  const match = withExplicitUnit.match(
    /^([+-]?\d+(?:\.\d+)?)?([+-]\d+(?:\.\d+)?)\*?i$/
  );
  if (match) {
    return {
      re: Number(match[1] ?? 0),
      im: Number(match[2])
    };
  }

  const pureImaginary = normalized.match(/^([+-]?\d+(?:\.\d+)?)\*?i$/);
  if (pureImaginary) {
    return { re: 0, im: Number(pureImaginary[1]) };
  }

  const real = Number(normalized);
  return Number.isFinite(real) ? { re: real, im: 0 } : null;
}

async function evaluateComplexParts(answer: string) {
  try {
    const { evaluate } = await import("mathjs");
    const result = evaluate(mathInputToMathExpression(normalizeComplexAnswer(answer)));
    if (typeof result === "number") {
      return Number.isFinite(result) ? { re: result, im: 0 } : null;
    }

    if (isComplexLike(result)) {
      return { re: result.re, im: result.im };
    }
  } catch {
    // mathjs throws on malformed or partial complex input; returning null
    // signals "could not evaluate" so the caller safely falls back to the
    // string-level and Cartesian comparisons instead.
    return null;
  }

  return null;
}

/**
 * Parse a learner-supplied vector into a plain numeric array.
 *
 * Accepts both an already-structured `number[]` (passed straight through) and
 * the many textual spellings a student might type. Before splitting it strips:
 *  - LaTeX angle brackets `\langle` / `\rangle`;
 *  - every kind of surrounding bracket — `(` `)` `[` `]` `<` `>`;
 *  - matrix / structured wrappers handled by {@link normalizeStructuredInput}.
 * Components may be separated by commas, semicolons, or whitespace.
 *
 * @param value - A `number[]`, a vector string such as `"<1,2,3>"` or
 *   `"(1, 2, 3)"`, or any other JSON value.
 * @returns The parsed numeric components, or `null` when the input is not a
 *   vector or contains a non-finite entry. Callers treat `null` as
 *   "not a vector" rather than as a thrown error.
 */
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

async function validateNumeric(
  expected: number,
  tolerance: number,
  submittedAnswer: JsonValue
) {
  const numeric =
    typeof submittedAnswer === "number"
      ? submittedAnswer
      : typeof submittedAnswer === "string"
        ? await evaluateNumericInput(submittedAnswer)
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
    return fail(submittedAnswer, "Enter a vector like <1,2>.", "vector-format");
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
    return fail(submittedAnswer, "Enter a matrix like <<1,3>|<1,2>>.", "matrix-format");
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

  if (correct) {
    return pass(matrix, "Correct.");
  }

  const determinantSlip = diagnoseDeterminantDrop(matrix, rule.expected);
  if (determinantSlip) {
    return fail(matrix, determinantSlip, "matrix-determinant");
  }

  return fail(matrix, "One or more matrix entries are off.", "incorrect");
}

async function validateStepDerivation(
  rule: StepValidationRule,
  submittedAnswer: JsonValue
) {
  if (!isJsonObject(submittedAnswer)) {
    return fail(submittedAnswer, "Fill each derivation step.", "step-field-error");
  }

  const fieldFeedback: Record<string, string> = {};
  const stepOutcomes = await Promise.all(
    rule.steps.map(async (step) => {
      const value = submittedAnswer[step.id];
      const correct =
        typeof value === "string" &&
        (step.acceptedLatex.some(
          (accepted) =>
            normalizeLatexForComparison(value) === normalizeLatexForComparison(accepted)
        ) ||
          (await isEquivalentMathExpression(value, step.acceptedLatex)));

      if (!correct) {
        fieldFeedback[step.id] = step.hintMarkdown ?? "Check this derivation step.";
      }

      return correct;
    })
  );
  const allCorrect = stepOutcomes.every(Boolean);

  return allCorrect
    ? pass(submittedAnswer, "Correct.")
    : fail(
        submittedAnswer,
        "At least one derivation step needs revision.",
        "step-field-error",
        fieldFeedback
      );
}

async function isEquivalentMathExpression(
  candidateInput: string,
  acceptedLatex: string[]
) {
  const candidate = mathInputToMathExpression(candidateInput);
  const { evaluate, simplify } = await import("mathjs");

  for (const accepted of acceptedLatex) {
    const expected = latexToMathExpression(accepted);

    try {
      if (simplify(`(${candidate}) - (${expected})`).toString() === "0") {
        return true;
      }

      let agreeingSamples = 0;
      let mismatched = false;

      for (const scope of SAMPLE_SCOPES) {
        let candidateValue: unknown;
        let expectedValue: unknown;
        try {
          candidateValue = evaluate(candidate, scope);
          expectedValue = evaluate(expected, scope);
        } catch {
          // Skip points the expression cannot be evaluated at (e.g. a
          // variable that is not in scope).
          continue;
        }

        const candidateFinite =
          typeof candidateValue === "number" && Number.isFinite(candidateValue);
        const expectedFinite =
          typeof expectedValue === "number" && Number.isFinite(expectedValue);
        if (!candidateFinite || !expectedFinite) {
          // Skip points outside the domain of either expression.
          continue;
        }

        if (closeNumber(candidateValue, expectedValue)) {
          agreeingSamples += 1;
        } else {
          mismatched = true;
          break;
        }
      }

      if (!mismatched && agreeingSamples >= MIN_AGREEING_SAMPLES) {
        return true;
      }
    } catch {
      // simplify() can throw on an unparseable candidate/accepted pair;
      // skipping this accepted form (rather than failing) just means the
      // next accepted form still gets a chance to match.
      continue;
    }
  }

  return false;
}

async function evaluateNumericInput(input: string) {
  const trimmed = input.trim();
  if (trimmed.length === 0) {
    return Number.NaN;
  }

  const direct = Number(trimmed);
  if (Number.isFinite(direct)) {
    return direct;
  }

  try {
    const { evaluate } = await import("mathjs");
    const result = evaluate(mathInputToMathExpression(trimmed));
    return typeof result === "number" && Number.isFinite(result) ? result : Number.NaN;
  } catch {
    // Incomplete or non-numeric input is expected while a learner is still
    // typing; NaN is the documented "not a number" sentinel that
    // validateNumeric already handles as an invalid-number outcome.
    return Number.NaN;
  }
}

function mathInputToMathExpression(input: string) {
  return latexToMathExpression(input)
    .replace(/\bln\(/g, "log(")
    .replace(/\binfinity\b|\binfty\b|\binf\b/g, "Infinity");
}

function latexToMathExpression(latex: string) {
  return replaceLatexWrappers(latex)
    .replace(/\\left|\\right/g, "")
    .replace(/\\cdot|\\times/g, "*")
    .replace(/\\pi/g, "pi")
    .replace(/\\mathbf\{([^{}]+)\}/g, "$1")
    .replace(/\\mathbb\{([^{}]+)\}/g, "$1")
    .replace(/\\text\{([^{}]+)\}/g, "$1")
    .replace(/\\overrightarrow\{([^{}]+)\}/g, "$1")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\ln/g, "log")
    .replace(/\\log/g, "log")
    .replace(/\\exp/g, "exp")
    .replace(/\\mathrm\{([^{}]+)\}/g, "$1")
    .replace(/\\operatorname\{([^{}]+)\}/g, "$1")
    .replace(/([0-9)])(sqrt|sin|cos|tan|log|exp)\(/g, "$1*$2(")
    .replace(/([0-9)])([A-Za-z])/g, "$1*$2")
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
      .replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)")
      .replace(/\\sqrt\s*([A-Za-z0-9])/g, "sqrt($1)");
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

  const mapleMatrix = parseMapleMatrixInput(value);
  if (mapleMatrix) {
    const numericMatrix = mapleMatrix.map((row) => row.map(Number));
    return numericMatrix.every((row) => row.every(Number.isFinite))
      ? numericMatrix
      : null;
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

function mathInputMistakeFeedback(
  answer: string
): { code: ValidationFeedbackCode; message: string } | null {
  const openBraces = [...answer].filter((character) => character === "{").length;
  const closeBraces = [...answer].filter((character) => character === "}").length;

  if (openBraces !== closeBraces) {
    return {
      code: "input-grouping",
      message:
        "Check grouping symbols. Use parentheses for grouped input, such as (x+1)/(2)."
    };
  }

  if (/(^|[^\\])frac\{/.test(answer)) {
    return {
      code: "input-fraction",
      message: "Use calculator-style division, for example (x+1)/(2)."
    };
  }

  if (/\\frac/.test(answer)) {
    return {
      code: "input-fraction",
      message: "You do not need backslash fraction commands here. Type (x+1)/(2)."
    };
  }

  if (/\\sqrt/.test(answer)) {
    return {
      code: "input-root",
      message: "Use sqrt(...), for example sqrt(x+1)."
    };
  }

  if (/\^[A-Za-z0-9]{2,}/.test(answer)) {
    return {
      code: "input-exponent",
      message: "Use parentheses for multi-character exponents, for example x^(10)."
    };
  }

  return null;
}

// Misconception detectors — run only on answers already judged incorrect, so
// they never affect pass/fail logic, only the guidance string returned.

async function diagnoseBinomialSlip(
  candidateInput: string,
  acceptedLatex: string[]
): Promise<string | null> {
  const candidate = mathInputToMathExpression(candidateInput);
  const { simplify } = await import("mathjs");

  for (const accepted of acceptedLatex) {
    const expected = latexToMathExpression(accepted);
    try {
      const residual = simplify(`(${expected}) - (${candidate})`)
        .toString()
        .replace(/\s+/g, "");
      if (/^[+-]?(\d+\*)?[a-z]\*[a-z]$/.test(residual)) {
        return "Check your expansion of (x+h)^2 - don't forget the middle 2xh term!";
      }
      if (/^[+-]?(\d+\*)?[a-z]\^2$/.test(residual)) {
        return "Check your expansion - a squared term (such as h^2) has been dropped.";
      }
    } catch {
      // This is a best-effort hint detector run only on already-incorrect
      // answers; an unparseable form simply yields no diagnosis, so move on
      // to the next accepted answer without affecting pass/fail.
      continue;
    }
  }

  return null;
}

function diagnoseDeterminantDrop(
  submitted: number[][],
  expected: number[][]
): string | null {
  if (submitted.length !== expected.length || submitted.length === 0) {
    return null;
  }

  let ratio: number | null = null;
  for (let rowIndex = 0; rowIndex < expected.length; rowIndex += 1) {
    const expectedRow = expected[rowIndex];
    const submittedRow = submitted[rowIndex];
    if (!expectedRow || !submittedRow || expectedRow.length !== submittedRow.length) {
      return null;
    }

    for (let columnIndex = 0; columnIndex < expectedRow.length; columnIndex += 1) {
      const expectedValue = expectedRow[columnIndex] ?? 0;
      const submittedValue = submittedRow[columnIndex] ?? 0;
      if (Math.abs(expectedValue) < 1e-9) {
        if (Math.abs(submittedValue) > 1e-9) {
          return null;
        }
        continue;
      }

      const entryRatio = submittedValue / expectedValue;
      if (ratio === null) {
        ratio = entryRatio;
      } else if (Math.abs(entryRatio - ratio) > 1e-6) {
        return null;
      }
    }
  }

  if (ratio !== null && Number.isFinite(ratio) && Math.abs(ratio - 1) > 1e-6) {
    return "Your matrix components are structurally on the right track - check whether you forgot to divide by the determinant value (the 1/(ad-bc) scalar).";
  }

  return null;
}

function diagnoseIntervalEndpoints(
  candidate: string,
  acceptedLatex: string[]
): string | null {
  const loosen = (value: string) =>
    normalizeIntervalAnswer(value).replace(/[[\]]/g, (bracket) =>
      bracket === "[" ? "(" : ")"
    );
  const looseCandidate = loosen(candidate);

  for (const accepted of acceptedLatex) {
    if (
      looseCandidate === loosen(accepted) &&
      normalizeIntervalAnswer(candidate) !== normalizeIntervalAnswer(accepted)
    ) {
      return "Look closely at your endpoints - is each boundary value strictly excluded ( ) or included [ ]? Match the bracket to < versus <=.";
    }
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

function isComplexLike(value: unknown): value is { re: number; im: number } {
  return (
    typeof value === "object" &&
    value !== null &&
    "re" in value &&
    "im" in value &&
    typeof value.re === "number" &&
    typeof value.im === "number" &&
    Number.isFinite(value.re) &&
    Number.isFinite(value.im)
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
