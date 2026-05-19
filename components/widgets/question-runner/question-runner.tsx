"use client";

import { CheckCircle2, Eye, Lightbulb, Send, XCircle } from "lucide-react";
import * as React from "react";
import { MathBlock, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import type {
  JsonValue,
  Question,
  QuestionAttempt,
  UUID,
  XPEvent
} from "@/lib/content";
import { calculateQuestionXpAward } from "@/lib/game/xp";
import { validateQuestionAnswer } from "@/lib/math/validation";
import { createSRSCardFromAttempt } from "@/lib/srs";
import { useGameStore, useProgressStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";
import { cn } from "@/lib/utils";
import {
  AnswerInput,
  AnswerInputGuide,
  defaultAnswerForQuestion,
  type StepFeedbackState
} from "./answer-input";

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
  const srsCardsById = useProgressStore((state) => state.srsCardsById);
  const upsertAttempt = useProgressStore((state) => state.upsertAttempt);
  const upsertSrsCard = useProgressStore((state) => state.upsertSrsCard);
  const [answer, setAnswer] = React.useState<JsonValue>(() =>
    defaultAnswerForQuestion(question)
  );
  const [attemptCount, setAttemptCount] = React.useState(0);
  const [hintCount, setHintCount] = React.useState(0);
  const [solutionShown, setSolutionShown] = React.useState(false);
  const [status, setStatus] = React.useState<RunnerStatus>("idle");
  const [feedback, setFeedback] = React.useState("");
  const [awardedXp, setAwardedXp] = React.useState(0);
  const [fieldFeedback, setFieldFeedback] = React.useState<Record<string, string>>({});
  const [stepMissesById, setStepMissesById] = React.useState<Record<string, number>>(
    {}
  );
  const [recentlyIncorrectStepIds, setRecentlyIncorrectStepIds] = React.useState(
    new Set<string>()
  );
  const startedAtRef = React.useRef(nowIso());
  const stepFeedback: StepFeedbackState = {
    fieldFeedback,
    missesByStepId: stepMissesById,
    recentlyIncorrectStepIds
  };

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
      if (
        !Object.values(srsCardsById).some((card) => card.questionId === question.id)
      ) {
        upsertSrsCard(
          createSRSCardFromAttempt(attempt, {
            id: `srs-${question.id}`,
            createdAt: completedAt
          })
        );
      }
      setAwardedXp(xpAward.amount);
      setFieldFeedback({});
      setRecentlyIncorrectStepIds(new Set());
    } else {
      const nextFieldFeedback = outcome.fieldFeedback ?? {};
      const wrongStepIds = Object.keys(nextFieldFeedback);
      setFieldFeedback(nextFieldFeedback);
      setRecentlyIncorrectStepIds(new Set(wrongStepIds));
      setStepMissesById((previous) => {
        const next = { ...previous };
        for (const stepId of wrongStepIds) {
          next[stepId] = (next[stepId] ?? 0) + 1;
        }
        return next;
      });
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
        <AnswerInput
          answer={answer}
          onAnswerChange={setAnswer}
          question={question}
          stepFeedback={stepFeedback}
        />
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
              <MathText text={`${feedback} +${awardedXp} XP`} />
            </span>
          ) : null}
          {status === "incorrect" ? (
            <span className="inline-flex items-center gap-2 text-red-700">
              <XCircle className="size-4" aria-hidden="true" />
              <MathText text={feedback} />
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

function createUuid(): UUID {
  return crypto.randomUUID();
}
