"use client";

import { CheckCircle2, Eye, Lightbulb, Send, XCircle } from "lucide-react";
import * as React from "react";
import { MathBlock, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import type {
  JsonValue,
  Question,
  QuestionAttempt,
  SRSCard,
  UUID,
  XPEvent
} from "@/lib/content";
import {
  calculateNextStreakDays,
  calculateQuestionXpAward,
  toLocalDateString,
  type QuestionXpAward
} from "@/lib/game/xp";
import { validateQuestionAnswer, type ValidationOutcome } from "@/lib/math/validation";
import { createSRSCardFromAttempt, reviewSRSCard } from "@/lib/srs";
import { useGameStore, useProgressStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";
import { cn } from "@/lib/utils";
import {
  AnswerInput,
  AnswerInputGuide,
  SyntaxBoundaryBanner,
  defaultAnswerForQuestion,
  type StepFeedbackState
} from "./answer-input";

interface QuestionRunnerProps {
  className?: string;
  onAnswered?: (correct: boolean) => void;
  question: Question;
  submitVariant?: "default" | "outline" | "secondary";
}

type RunnerStatus = "idle" | "checking" | "correct" | "incorrect";

interface BuildQuestionAttemptInput {
  completedAt: string;
  hintCount: number;
  nextAttemptCount: number;
  outcome: ValidationOutcome;
  question: Question;
  solutionShown: boolean;
  startedAt: string;
  xpAwarded: number;
}

export function QuestionRunner({
  className,
  onAnswered,
  question,
  submitVariant = "default"
}: QuestionRunnerProps) {
  const addXPEvent = useGameStore((state) => state.addXPEvent);
  const progress = useProgressStore((state) => state.progress);
  const markQuestionCompleted = useProgressStore(
    (state) => state.markQuestionCompleted
  );
  const setStreakDays = useProgressStore((state) => state.setStreakDays);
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
    if (status === "checking" || status === "correct") {
      return;
    }

    setStatus("checking");
    const outcome = await validateQuestionAnswer(question, answer);
    const completedAt = nowIso();
    const nextAttemptCount = attemptCount + 1;
    setAttemptCount(nextAttemptCount);
    const wasAlreadyCompleted = progress.completedQuestionIds.includes(question.id);
    const activityDate = toLocalDateString(new Date(completedAt));
    // Studying counts as activity whether or not the answer was correct, so
    // a day of practice never silently breaks the streak.
    const nextStreakDays = calculateNextStreakDays(
      progress.currentStreakDays,
      progress.lastStudyDate,
      activityDate
    );

    const xpAward = calculateQuestionXpAward({
      difficulty: question.difficulty,
      correct: outcome.correct,
      firstTry: nextAttemptCount === 1,
      hintCount,
      solutionShown,
      streakDays: nextStreakDays
    });

    const attempt = buildQuestionAttempt({
      completedAt,
      hintCount,
      nextAttemptCount,
      outcome,
      question,
      solutionShown,
      startedAt: startedAtRef.current,
      xpAwarded: outcome.correct && !wasAlreadyCompleted ? xpAward.amount : 0
    });
    upsertAttempt(attempt);
    setStreakDays(nextStreakDays, activityDate, completedAt);
    const existingSrsCard = findSrsCardForQuestion(srsCardsById, question.id);

    if (outcome.correct) {
      if (!wasAlreadyCompleted) {
        addXPEvent(buildQuestionXpEvent(question, attempt.id, xpAward, completedAt));
      }
      markQuestionCompleted(question.id);
      upsertSrsCard(getNextSrsCard(attempt, existingSrsCard, 5, completedAt));
      setAwardedXp(wasAlreadyCompleted ? 0 : xpAward.amount);
      setFieldFeedback({});
      setRecentlyIncorrectStepIds(new Set());
    } else {
      if (existingSrsCard) {
        upsertSrsCard(getNextSrsCard(attempt, existingSrsCard, 2, completedAt));
      }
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
    setFeedback(getFeedbackMessage(outcome, wasAlreadyCompleted));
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
            Quick Check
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
        <div>
          <SyntaxBoundaryBanner question={question} />
          <AnswerInput
            answer={answer}
            onAnswerChange={setAnswer}
            question={question}
            stepFeedback={stepFeedback}
          />
        </div>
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
            <span className="math1a-correct-flash inline-flex items-center gap-2 px-2 py-1 text-success">
              <CheckCircle2 className="math1a-check-draw size-4" aria-hidden="true" />
              <MathText text={`${feedback} +${awardedXp} XP`} />
            </span>
          ) : null}
          {status === "incorrect" ? (
            <span className="inline-flex items-center gap-2 text-review">
              <XCircle className="size-4" aria-hidden="true" />
              <MathText text={feedback} />
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className="btn-tactile border-2 border-rim"
            disabled={hintCount >= question.hints.length}
            onClick={revealHint}
            type="button"
            variant="outline"
          >
            <Lightbulb className="size-4" aria-hidden="true" />
            Hint
          </Button>
          <Button
            className="btn-tactile border-2 border-rim"
            onClick={revealSolution}
            type="button"
            variant="outline"
          >
            <Eye className="size-4" aria-hidden="true" />
            Solution
          </Button>
          <Button
            className="btn-tactile border-2 border-rim bg-primary text-white hover:bg-primary"
            disabled={status === "checking" || status === "correct"}
            onClick={submitAnswer}
            type="button"
            variant={submitVariant}
          >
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

function buildQuestionAttempt({
  completedAt,
  hintCount,
  nextAttemptCount,
  outcome,
  question,
  solutionShown,
  startedAt,
  xpAwarded
}: BuildQuestionAttemptInput): QuestionAttempt {
  return {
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
    xpAwarded,
    startedAt,
    completedAt,
    durationMs: Math.max(0, Date.parse(completedAt) - Date.parse(startedAt)),
    createdAt: startedAt,
    updatedAt: completedAt
  };
}

function buildQuestionXpEvent(
  question: Question,
  questionAttemptId: UUID,
  xpAward: QuestionXpAward,
  occurredAt: string
): XPEvent {
  return {
    id: `xp-question-${question.id}`,
    createdAt: occurredAt,
    updatedAt: occurredAt,
    occurredAt,
    reason: xpAward.reason,
    amount: xpAward.amount,
    baseAmount: xpAward.baseAmount,
    multiplier: xpAward.multiplier,
    difficulty: question.difficulty,
    questionId: question.id,
    questionAttemptId
  };
}

function findSrsCardForQuestion(srsCardsById: Record<UUID, SRSCard>, questionId: UUID) {
  return Object.values(srsCardsById).find((card) => card.questionId === questionId);
}

function getNextSrsCard(
  attempt: QuestionAttempt,
  existingCard: SRSCard | undefined,
  grade: 2 | 5,
  completedAt: string
) {
  if (existingCard) {
    return reviewSRSCard(existingCard, grade, new Date(completedAt)).card;
  }

  return createSRSCardFromAttempt(attempt, {
    id: `srs-${attempt.questionId}`,
    createdAt: completedAt
  });
}

function getFeedbackMessage(outcome: ValidationOutcome, wasAlreadyCompleted: boolean) {
  if (!outcome.correct) {
    const feedback = outcome.feedback.trim();
    return feedback.toLowerCase().startsWith("not quite")
      ? `${feedback} Want a hint, or see the first step?`
      : `Not quite. Want a hint, or see the first step? ${feedback}`;
  }

  const feedback =
    outcome.feedback.trim().toLowerCase() === "correct."
      ? "Nice - that is the right idea."
      : `Nice - ${outcome.feedback}`;

  if (!wasAlreadyCompleted) {
    return feedback;
  }

  return `${feedback} This question is already complete, so no extra XP was awarded.`;
}
