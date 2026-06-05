"use client";

import { TriangleAlert } from "lucide-react";
import * as React from "react";
import { Math as InlineMath, MathBlock, MathText } from "@/components/math";
import type { JsonObject, JsonValue, Question } from "@/lib/content";
import {
  MAPLE_STYLE_INPUT_DESCRIPTION,
  mathInputToLatexPreview
} from "@/lib/math/plainInput";
import { cn } from "@/lib/utils";

const TERMINAL_FIELD =
  "w-full rounded-md border-2 border-rim bg-rim px-3 py-2 font-mono text-sm text-white " +
  "caret-accent shadow-hard-sm outline-none placeholder:text-white/35 " +
  "focus-visible:border-accent disabled:opacity-60";

const MACROS: { label: string; code: string }[] = [
  { label: "Fraction", code: "(a)/(b)" },
  { label: "Root", code: "sqrt(x)" },
  { label: "Exponential", code: "exp(4)" },
  { label: "Power", code: "x^4" },
  { label: "Vector", code: "<1,-2,3>" },
  { label: "Matrix", code: "<<1,3>|<1,2>>" },
  { label: "Trig", code: "sin(x)" },
  { label: "Integral", code: "int(x^2,x)" }
];

export interface StepFeedbackState {
  fieldFeedback?: Record<string, string>;
  missesByStepId?: Record<string, number>;
  recentlyIncorrectStepIds?: Set<string>;
}

interface AnswerInputProps {
  answer: JsonValue;
  disabled?: boolean;
  labelPrefix?: string;
  onAnswerChange: React.Dispatch<React.SetStateAction<JsonValue>>;
  question: Question;
  stepFeedback?: StepFeedbackState;
}

export function AnswerInput({
  answer,
  disabled = false,
  labelPrefix,
  onAnswerChange,
  question,
  stepFeedback
}: AnswerInputProps) {
  const label = (value: string) =>
    labelPrefix ? `${labelPrefix} ${value.toLowerCase()}` : value;

  switch (question.kind) {
    case "mcq":
      return (
        <fieldset className="space-y-2" disabled={disabled}>
          <legend className="sr-only">{label("answer choices")}</legend>
          {question.options?.map((option) => (
            <label
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-border bg-background px-3 py-2 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/25"
              key={option.id}
            >
              <input
                checked={answer === option.id}
                className="size-4 accent-primary"
                name={question.id}
                onChange={() => onAnswerChange(option.id)}
                type="radio"
                value={option.id}
              />
              <span>{option.label}</span>
              {option.bodyLatex ? (
                <InlineMath latex={option.bodyLatex} />
              ) : (
                <MathText text={option.bodyMarkdown} />
              )}
            </label>
          ))}
        </fieldset>
      );
    case "numeric":
      return (
        <input
          aria-label={label("Numeric answer")}
          className={cn(TERMINAL_FIELD, "min-h-11")}
          disabled={disabled}
          inputMode="decimal"
          onChange={(event) => onAnswerChange(event.target.value)}
          placeholder="0"
          type="text"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "vector":
      return (
        <input
          aria-label={label("Vector answer")}
          className={cn(TERMINAL_FIELD, "min-h-11")}
          disabled={disabled}
          onChange={(event) => onAnswerChange(event.target.value)}
          placeholder="<1,-2,3>"
          type="text"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "free-form-latex":
      return (
        <textarea
          aria-label={label("Math input answer")}
          className={cn(TERMINAL_FIELD, "min-h-24 resize-y")}
          disabled={disabled}
          onChange={(event) => onAnswerChange(event.target.value)}
          placeholder="(x^2)/(2)"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "matrix":
      return (
        <textarea
          aria-label={label("Matrix answer")}
          className={cn(TERMINAL_FIELD, "min-h-24 resize-y")}
          disabled={disabled}
          onChange={(event) => onAnswerChange(event.target.value)}
          placeholder="<<1,0>|<0,1>>"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "step-derivation":
      return (
        <StepDerivationInputs
          answer={answer}
          disabled={disabled}
          labelPrefix={labelPrefix}
          onAnswerChange={onAnswerChange}
          question={question}
          stepFeedback={stepFeedback}
        />
      );
  }
}

export function SyntaxBoundaryBanner({ question }: { question: Question }) {
  const hint = question.syntaxHint?.trim() ?? "";
  if (hint.length === 0) {
    return null;
  }

  return (
    <div className="mb-3 overflow-hidden rounded-md border-2 border-amber-400 shadow-[0_0_14px_-2px_rgba(251,191,36,0.7)]">
      {/* glowing HUD header */}
      <div className="flex items-center gap-2 border-b-2 border-amber-400 bg-amber-400 px-3 py-1">
        <TriangleAlert className="size-3.5 text-rim" aria-hidden="true" />
        <span className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.16em] text-rim">
          [ Console Syntax Boundary ]
        </span>
      </div>
      <p className="bg-amber-50 px-3 py-2 font-mono text-xs leading-5 text-amber-950">
        {hint}
      </p>
    </div>
  );
}

export function AnswerInputGuide({
  answer,
  question
}: {
  answer: JsonValue;
  question: Question;
}) {
  const showLatexGuide =
    question.kind === "free-form-latex" || question.kind === "step-derivation";
  const showMatrixGuide = question.kind === "matrix";
  const showVectorGuide = question.kind === "vector";

  if (!showLatexGuide && !showMatrixGuide && !showVectorGuide) {
    return null;
  }

  const contextNote = showMatrixGuide
    ? "Maple columns: <<1,3>|<1,2>> = column <1,3> then column <1,2>."
    : showVectorGuide
      ? "Maple vectors use angle brackets, e.g. <1,-2,3>."
      : MAPLE_STYLE_INPUT_DESCRIPTION;

  return (
    <div className="mt-3 overflow-hidden rounded-md border-2 border-rim shadow-hard-sm">
      {/* HUD header bar */}
      <div className="flex items-center gap-2 border-b-2 border-rim bg-rim px-3 py-1.5">
        <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.18em] text-white/80">
          Syntax Macros
        </span>
      </div>

      {/* hairline-partitioned macro grid */}
      <div className="grid grid-cols-2 gap-px bg-rim/15 sm:grid-cols-4">
        {MACROS.map((macro) => (
          <div className="flex flex-col gap-0.5 bg-surface p-2.5" key={macro.code}>
            <span className="text-[0.62rem] font-semibold uppercase tracking-wide text-ink-muted">
              {macro.label}
            </span>
            <code className="font-mono text-xs font-bold text-primary">
              {macro.code}
            </code>
          </div>
        ))}
      </div>

      {/* contextual notes + live preview */}
      <div className="space-y-2 border-t-2 border-rim bg-surface px-3 py-2.5">
        {question.kind === "free-form-latex" &&
        typeof answer === "string" &&
        answer.trim().length > 0 ? (
          <div className="rounded border-2 border-rim bg-rim px-3 py-2">
            <span className="font-mono text-[0.62rem] uppercase tracking-wide text-white/45">
              Rendered output
            </span>
            <MathBlock
              className="mt-1 border-0 bg-transparent text-white"
              latex={mathInputToLatexPreview(answer)}
            />
          </div>
        ) : null}
        <p className="font-mono text-[0.7rem] leading-5 text-ink-muted">
          {contextNote}
        </p>
      </div>
    </div>
  );
}

export function defaultAnswerForQuestion(question: Question): JsonValue {
  if (question.kind === "mcq") {
    return question.options?.[0]?.id ?? "";
  }

  if (
    question.kind === "step-derivation" &&
    question.validation.kind === "step-derivation"
  ) {
    return Object.fromEntries(
      question.validation.steps.map((step) => [step.id, ""])
    ) as JsonObject;
  }

  return "";
}

function StepDerivationInputs({
  answer,
  disabled,
  labelPrefix,
  onAnswerChange,
  question,
  stepFeedback
}: AnswerInputProps) {
  if (question.validation.kind !== "step-derivation") {
    return null;
  }

  return (
    <fieldset className="space-y-3" disabled={disabled}>
      <legend className="sr-only">Derivation steps</legend>
      {question.validation.steps.map((step, index) => {
        const stepAnswer = isJsonObject(answer) ? answer[step.id] : "";
        const value = typeof stepAnswer === "string" ? stepAnswer : "";
        const misses = stepFeedback?.missesByStepId?.[step.id] ?? 0;
        const fieldFeedback = stepFeedback?.fieldFeedback?.[step.id];
        const showHint = misses >= 2 && step.hintMarkdown;
        const recentlyIncorrect =
          stepFeedback?.recentlyIncorrectStepIds?.has(step.id) ?? false;

        return (
          <label className="grid gap-2 text-sm" key={step.id}>
            <span className="font-medium">
              Step {index + 1}: <MathText text={step.promptMarkdown} />
            </span>
            <textarea
              aria-describedby={`${step.id}-feedback ${step.id}-preview`}
              aria-invalid={recentlyIncorrect}
              aria-label={
                labelPrefix
                  ? `${labelPrefix} derivation step ${index + 1}`
                  : `Derivation step ${index + 1}`
              }
              className={cn(
                TERMINAL_FIELD,
                "min-h-20 resize-y",
                recentlyIncorrect && "border-review math1a-shake"
              )}
              onChange={(event) => {
                const previous = isJsonObject(answer) ? answer : {};
                onAnswerChange({
                  ...previous,
                  [step.id]: event.target.value
                });
              }}
              placeholder={plainPlaceholderForStep(step.acceptedLatex[0])}
              value={value}
            />
            {value.trim().length > 0 ? (
              <div
                className="rounded border border-border bg-white px-3 py-2"
                id={`${step.id}-preview`}
              >
                <span className="text-xs text-muted-foreground">Step preview</span>
                <MathBlock className="mt-2" latex={mathInputToLatexPreview(value)} />
              </div>
            ) : null}
            {fieldFeedback ? (
              <span className="text-xs text-foreground" id={`${step.id}-feedback`}>
                <MathText text={fieldFeedback} />
              </span>
            ) : null}
            {showHint ? (
              <span className="text-xs text-muted-foreground">
                Hint after 2 misses: <MathText text={step.hintMarkdown ?? ""} />
              </span>
            ) : null}
          </label>
        );
      })}
    </fieldset>
  );
}

function isJsonObject(value: JsonValue): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function plainPlaceholderForStep(value: string | undefined) {
  if (!value) {
    return "step answer";
  }

  return value
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)")
    .replace(/\\sqrt\{([^{}]+)\}/g, "sqrt($1)")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\mathbf\{([^{}]+)\}/g, "$1")
    .replace(/[{}]/g, "");
}
