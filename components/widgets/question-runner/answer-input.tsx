"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock, MathText } from "@/components/math";
import type { JsonObject, JsonValue, Question } from "@/lib/content";
import {
  MAPLE_STYLE_INPUT_DESCRIPTION,
  mathInputToLatexPreview
} from "@/lib/math/plainInput";
import { cn } from "@/lib/utils";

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
          className="min-h-11 w-full rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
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
          className="min-h-11 w-full rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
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
          className="min-h-24 w-full resize-y rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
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
          className="min-h-24 w-full resize-y rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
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

  return (
    <div className="mt-3 rounded-md border border-border bg-background px-3 py-3 text-sm">
      <div className="grid gap-2 sm:grid-cols-3">
        <span>
          Fraction <code className="font-mono">(a)/(b)</code>
        </span>
        <span>
          Root <code className="font-mono">sqrt(x)</code>
        </span>
        <span>
          Exponential <code className="font-mono">exp(4)</code>
        </span>
        <span>
          Power <code className="font-mono">x^4</code>
        </span>
        <span>
          Vector <code className="font-mono">&lt;1,-2,3&gt;</code>
        </span>
        <span>
          Matrix <code className="font-mono">&lt;&lt;1,3&gt;|&lt;1,2&gt;&gt;</code>
        </span>
        <span>
          Trig <code className="font-mono">sin(x)</code>
        </span>
        <span>
          Integral <code className="font-mono">int(x^2,x)</code>
        </span>
      </div>
      {question.kind === "free-form-latex" &&
      typeof answer === "string" &&
      answer.trim().length > 0 ? (
        <div className="mt-3 rounded border border-border bg-white px-3 py-2">
          <span className="text-xs text-muted-foreground">Rendered preview</span>
          <MathBlock className="mt-2" latex={mathInputToLatexPreview(answer)} />
        </div>
      ) : null}
      {showMatrixGuide ? (
        <p className="mt-3 text-xs text-muted-foreground">
          Use Maple-style matrix columns:{" "}
          <code className="font-mono">&lt;&lt;1,3&gt;|&lt;1,2&gt;&gt;</code> means first
          column <code className="font-mono">&lt;1,3&gt;</code> and second column{" "}
          <code className="font-mono">&lt;1,2&gt;</code>.
        </p>
      ) : null}
      {showVectorGuide ? (
        <p className="mt-3 text-xs text-muted-foreground">
          Use Maple-style angle brackets for vectors, for example{" "}
          <code className="font-mono">&lt;1,-2,3&gt;</code>.
        </p>
      ) : null}
      {showLatexGuide ? (
        <p className="mt-3 text-xs text-muted-foreground">
          {MAPLE_STYLE_INPUT_DESCRIPTION}
        </p>
      ) : null}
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
                "min-h-20 w-full resize-y rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
                recentlyIncorrect && "border-red-400 math1a-shake"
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
              <span className="text-xs text-red-700" id={`${step.id}-feedback`}>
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
