"use client";

import { CheckCircle2, Eye, Lightbulb, Send, XCircle } from "lucide-react";
import * as React from "react";
import { Math as InlineMath, MathBlock, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import type {
  JsonObject,
  JsonValue,
  Question,
  QuestionAttempt,
  UUID,
  XPEvent
} from "@/lib/content";
import { calculateQuestionXpAward } from "@/lib/game";
import { validateQuestionAnswer } from "@/lib/math/validation";
import { useGameStore, useProgressStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";
import { cn } from "@/lib/utils";

interface QuestionRunnerProps {
  className?: string;
  onAnswered?: (correct: boolean) => void;
  question: Question;
}

type RunnerStatus = "idle" | "checking" | "correct" | "incorrect";

export function QuestionRunner({
  className,
  onAnswered,
  question
}: QuestionRunnerProps) {
  const addXPEvent = useGameStore((state) => state.addXPEvent);
  const progress = useProgressStore((state) => state.progress);
  const markQuestionCompleted = useProgressStore(
    (state) => state.markQuestionCompleted
  );
  const upsertAttempt = useProgressStore((state) => state.upsertAttempt);
  const [answer, setAnswer] = React.useState<JsonValue>(() =>
    defaultAnswerForQuestion(question)
  );
  const [attemptCount, setAttemptCount] = React.useState(0);
  const [hintCount, setHintCount] = React.useState(0);
  const [solutionShown, setSolutionShown] = React.useState(false);
  const [status, setStatus] = React.useState<RunnerStatus>("idle");
  const [feedback, setFeedback] = React.useState("");
  const [awardedXp, setAwardedXp] = React.useState(0);
  const startedAtRef = React.useRef(nowIso());

  async function submitAnswer() {
    setStatus("checking");
    const outcome = await validateQuestionAnswer(question, answer);
    const completedAt = nowIso();
    const nextAttemptCount = attemptCount + 1;
    setAttemptCount(nextAttemptCount);

    const xpAward = calculateQuestionXpAward({
      difficulty: question.difficulty,
      correct: outcome.correct,
      firstTry: nextAttemptCount === 1,
      hintCount,
      solutionShown,
      streakDays: progress.currentStreakDays
    });

    const attempt: QuestionAttempt = {
      id: createUuid(),
      questionId: question.id,
      topicId: question.topicId,
      subTopicId: question.subTopicId,
      result: outcome.correct ? "correct" : "incorrect",
      submittedAnswer: outcome.normalizedAnswer,
      attemptNumber: nextAttemptCount,
      hintCount,
      solutionShown,
      firstTry: nextAttemptCount === 1,
      xpAwarded: outcome.correct ? xpAward.amount : 0,
      startedAt: startedAtRef.current,
      completedAt,
      durationMs: Math.max(
        0,
        Date.parse(completedAt) - Date.parse(startedAtRef.current)
      ),
      createdAt: startedAtRef.current,
      updatedAt: completedAt
    };

    upsertAttempt(attempt);

    if (outcome.correct) {
      const event: XPEvent = {
        id: createUuid(),
        createdAt: completedAt,
        updatedAt: completedAt,
        occurredAt: completedAt,
        reason: xpAward.reason,
        amount: xpAward.amount,
        baseAmount: xpAward.baseAmount,
        multiplier: xpAward.multiplier,
        difficulty: question.difficulty,
        questionId: question.id,
        questionAttemptId: attempt.id
      };

      addXPEvent(event);
      markQuestionCompleted(question.id);
      setAwardedXp(xpAward.amount);
    }

    setStatus(outcome.correct ? "correct" : "incorrect");
    setFeedback(outcome.feedback);
    onAnswered?.(outcome.correct);
  }

  function revealHint() {
    setHintCount((previous) => Math.min(question.hints.length, previous + 1));
  }

  function revealSolution() {
    setSolutionShown(true);
    setHintCount(question.hints.length);
  }

  return (
    <section
      aria-labelledby="question-runner-title"
      className={cn(
        "rounded-lg border border-border bg-white/82 p-4 shadow-sm",
        className
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-normal text-primary">
            Practice runner
          </p>
          <h2 id="question-runner-title" className="text-lg font-semibold">
            {question.tags[0] ?? "MATH1A practice"}
          </h2>
        </div>
        <span className="w-fit rounded-md border border-border bg-background px-2 py-1 font-mono text-xs">
          Difficulty {question.difficulty}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <MathText
          as="div"
          className="text-sm leading-6 text-foreground"
          text={question.promptMarkdown}
        />
        {question.promptLatex ? <MathBlock latex={question.promptLatex} /> : null}
        {renderAnswerInput(question, answer, setAnswer)}
      </div>

      <AnswerInputGuide answer={answer} question={question} />

      {hintCount > 0 ? (
        <div className="mt-4 space-y-2" aria-live="polite">
          {question.hints.slice(0, hintCount).map((hint, index) => (
            <div
              className="flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950"
              key={`${question.id}-hint-${index}`}
            >
              <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <MathText text={hint} />
            </div>
          ))}
        </div>
      ) : null}

      {solutionShown ? (
        <div className="mt-4 rounded-md border border-border bg-background px-3 py-3">
          <p className="text-sm font-medium">Solution</p>
          <MathText
            as="div"
            className="mt-1 text-sm leading-6 text-muted-foreground"
            text={question.solutionMarkdown}
          />
          {question.solutionLatex ? (
            <MathBlock className="mt-3" latex={question.solutionLatex} />
          ) : null}
        </div>
      ) : null}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="min-h-6 text-sm">
          {status === "correct" ? (
            <span className="inline-flex items-center gap-2 text-primary">
              <CheckCircle2 className="size-4" aria-hidden="true" />
              {feedback} +{awardedXp} XP
            </span>
          ) : null}
          {status === "incorrect" ? (
            <span className="inline-flex items-center gap-2 text-red-700">
              <XCircle className="size-4" aria-hidden="true" />
              {feedback}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            disabled={hintCount >= question.hints.length}
            onClick={revealHint}
            type="button"
            variant="outline"
          >
            <Lightbulb className="size-4" aria-hidden="true" />
            Hint
          </Button>
          <Button onClick={revealSolution} type="button" variant="outline">
            <Eye className="size-4" aria-hidden="true" />
            Solution
          </Button>
          <Button disabled={status === "checking"} onClick={submitAnswer} type="button">
            <Send className="size-4" aria-hidden="true" />
            Submit
          </Button>
        </div>
      </div>
    </section>
  );
}

function renderAnswerInput(
  question: Question,
  answer: JsonValue,
  setAnswer: React.Dispatch<React.SetStateAction<JsonValue>>
) {
  switch (question.kind) {
    case "mcq":
      return (
        <fieldset className="space-y-2">
          <legend className="sr-only">Answer choices</legend>
          {question.options?.map((option) => (
            <label
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-border bg-background px-3 py-2 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/25"
              key={option.id}
            >
              <input
                checked={answer === option.id}
                className="size-4 accent-primary"
                name={question.id}
                onChange={() => setAnswer(option.id)}
                type="radio"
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
          aria-label="Numeric answer"
          className="min-h-11 w-full rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          inputMode="decimal"
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="0"
          type="text"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "vector":
      return (
        <input
          aria-label="Vector answer"
          className="min-h-11 w-full rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="1, -2, 3"
          type="text"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "free-form-latex":
      return (
        <textarea
          aria-label="LaTeX answer"
          className="min-h-24 w-full resize-y rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="\\frac{x^2}{2}"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "matrix":
      return (
        <textarea
          aria-label="Matrix answer"
          className="min-h-24 w-full resize-y rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="1, 0; 0, 1"
          value={typeof answer === "string" ? answer : ""}
        />
      );
    case "step-derivation":
      if (question.validation.kind !== "step-derivation") {
        return null;
      }

      return (
        <fieldset className="space-y-3">
          <legend className="sr-only">Derivation steps</legend>
          {question.validation.steps.map((step, index) => {
            const stepAnswer = isJsonObject(answer) ? answer[step.id] : "";
            return (
              <label className="grid gap-2 text-sm" key={step.id}>
                <span className="font-medium">
                  Step {index + 1}: <MathText text={step.promptMarkdown} />
                </span>
                <textarea
                  aria-label={`Derivation step ${index + 1}`}
                  className="min-h-20 w-full resize-y rounded-md border border-border bg-white px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                  onChange={(event) => {
                    const previous = isJsonObject(answer) ? answer : {};
                    setAnswer({
                      ...previous,
                      [step.id]: event.target.value
                    });
                  }}
                  placeholder={step.acceptedLatex[0] ?? "\\text{step}"}
                  value={typeof stepAnswer === "string" ? stepAnswer : ""}
                />
                {step.hintMarkdown ? (
                  <span className="text-xs text-muted-foreground">
                    Hint after a miss: <MathText text={step.hintMarkdown} />
                  </span>
                ) : null}
              </label>
            );
          })}
        </fieldset>
      );
  }
}

function AnswerInputGuide({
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
          Fraction{" "}
          <code className="font-mono">
            \frac{"{a}"}
            {"{b}"}
          </code>
        </span>
        <span>
          Vector <code className="font-mono">(1,-2,3)</code>
        </span>
        <span>
          Matrix <code className="font-mono">1,0;0,1</code>
        </span>
        <span>
          Trig <code className="font-mono">\sin x</code>
        </span>
        <span>
          Limit <code className="font-mono">\lim_{"{x\\to a}"} f(x)</code>
        </span>
        <span>
          Integral <code className="font-mono">\int x\,dx</code>
        </span>
      </div>
      {question.kind === "free-form-latex" &&
      typeof answer === "string" &&
      answer.trim().length > 0 ? (
        <div className="mt-3 rounded border border-border bg-white px-3 py-2">
          <span className="text-xs text-muted-foreground">Live preview</span>
          <MathBlock className="mt-2" latex={answer} />
        </div>
      ) : null}
      {showMatrixGuide ? (
        <p className="mt-3 text-xs text-muted-foreground">
          Rows are separated by semicolons. A LaTeX matrix such as{" "}
          <code className="font-mono">
            \begin{"{pmatrix}"}1&amp;0\\0&amp;1\end{"{pmatrix}"}
          </code>{" "}
          is also accepted.
        </p>
      ) : null}
      {showVectorGuide ? (
        <p className="mt-3 text-xs text-muted-foreground">
          Use comma-separated components. Brackets, parentheses, and angle brackets are
          accepted.
        </p>
      ) : null}
    </div>
  );
}

function defaultAnswerForQuestion(question: Question): JsonValue {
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

function createUuid(): UUID {
  return crypto.randomUUID();
}

function isJsonObject(value: JsonValue): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
