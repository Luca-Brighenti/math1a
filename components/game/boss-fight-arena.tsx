"use client";

import { CheckCircle2, Clock, ShieldAlert, Swords } from "lucide-react";
import * as React from "react";
import { MathBlock, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import { AnswerInput } from "@/components/widgets/question-runner";
import type {
  BossFight,
  JsonObject,
  JsonValue,
  Question,
  UUID,
  XPEvent
} from "@/lib/content";
import { scoreBossFight } from "@/lib/game/bossFights";
import { validateQuestionAnswer } from "@/lib/math/validation";
import { useGameStore, useProgressStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";
import { cn } from "@/lib/utils";

const BOSS_PASS_XP = 50;

interface BossQuestionReview {
  answer: JsonValue;
  correct: boolean;
  feedback: string;
  normalizedAnswer: JsonValue;
  question: Question;
}

interface BossFightResult {
  passed: boolean;
  reviews: BossQuestionReview[];
  scorePercent: number;
}

interface BossFightData {
  bossFights: BossFight[];
  questions: Question[];
}

export function BossFightArena() {
  const [bossData, setBossData] = React.useState<BossFightData | null>(null);
  const [dataError, setDataError] = React.useState("");
  const [activeFightId, setActiveFightId] = React.useState("");
  const [startedAt, setStartedAt] = React.useState<string | null>(null);
  const [answers, setAnswers] = React.useState<Record<UUID, JsonValue>>({});
  const [remainingSeconds, setRemainingSeconds] = React.useState(600);
  const [result, setResult] = React.useState<BossFightResult | null>(null);
  const [submitWarning, setSubmitWarning] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const autoSubmittedRef = React.useRef(false);
  const addXPEvent = useGameStore((state) => state.addXPEvent);
  const bossFightAttemptsById = useGameStore((state) => state.bossFightAttemptsById);
  const completeBossFightAttempt = useGameStore(
    (state) => state.completeBossFightAttempt
  );
  const setTopicMastery = useProgressStore((state) => state.setTopicMastery);
  const bossFights = React.useMemo(() => bossData?.bossFights ?? [], [bossData]);
  const allBossQuestions = React.useMemo(() => bossData?.questions ?? [], [bossData]);
  const activeFight =
    bossFights.find((fight) => fight.id === activeFightId) ?? bossFights[0];
  const questionById = React.useMemo(
    () => new Map(allBossQuestions.map((question) => [question.id, question])),
    [allBossQuestions]
  );
  const questions = React.useMemo(
    () =>
      activeFight
        ? activeFight.questionIds
            .map((questionId) => questionById.get(questionId))
            .filter((question): question is Question => Boolean(question))
        : [],
    [activeFight, questionById]
  );

  React.useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetch("/content/bossFights.json").then((response) => {
        if (!response.ok) {
          throw new Error(`Boss fight request failed: ${response.status}`);
        }

        return response.json() as Promise<BossFight[]>;
      }),
      fetch("/content/questions.json").then((response) => {
        if (!response.ok) {
          throw new Error(`Question bank request failed: ${response.status}`);
        }

        return response.json() as Promise<Question[]>;
      })
    ])
      .then(([loadedBossFights, loadedQuestions]) => {
        if (!cancelled) {
          setBossData({ bossFights: loadedBossFights, questions: loadedQuestions });
          setActiveFightId((current) => current || loadedBossFights[0]?.id || "");
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setDataError(
            error instanceof Error ? error.message : "Could not load boss fights."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const submitBossFight = React.useCallback(
    async ({ force = false }: { force?: boolean } = {}) => {
      if (!startedAt || !activeFight || result || submitting) {
        return;
      }

      const unansweredCount = questions.filter(
        (question) => !isQuestionAnswered(question, answers[question.id])
      ).length;

      if (!force && unansweredCount > 0 && submitWarning.length === 0) {
        setSubmitWarning(
          `${unansweredCount} question${unansweredCount === 1 ? "" : "s"} unanswered. Submit again to finish anyway.`
        );
        return;
      }

      setSubmitting(true);
      setSubmitWarning("");
      const outcomes = await Promise.all(
        questions.map(async (question) => {
          const answer = answers[question.id] ?? "";
          const outcome = await validateQuestionAnswer(question, answer);
          return { answer, outcome, question };
        })
      );
      const completedAt = nowIso();
      const correctQuestionIds = outcomes
        .filter(({ outcome }) => outcome.correct)
        .map(({ question }) => question.id);
      const attempt = scoreBossFight(
        activeFight,
        correctQuestionIds,
        startedAt,
        completedAt
      );

      completeBossFightAttempt(attempt, activeFight.unlockTopicIds);
      if (attempt.passed) {
        setTopicMastery(activeFight.topicId, 80);
        awardBossPassXpOnce({
          activeFightId: activeFight.id,
          addXPEvent,
          attemptsById: bossFightAttemptsById,
          occurredAt: completedAt
        });
      }

      setResult({
        passed: attempt.passed,
        scorePercent: attempt.scorePercent,
        reviews: outcomes.map(({ answer, outcome, question }) => ({
          answer,
          correct: outcome.correct,
          feedback: outcome.feedback,
          normalizedAnswer: outcome.normalizedAnswer,
          question
        }))
      });
      setSubmitting(false);
    },
    [
      activeFight,
      addXPEvent,
      answers,
      bossFightAttemptsById,
      completeBossFightAttempt,
      questions,
      result,
      setTopicMastery,
      startedAt,
      submitWarning.length,
      submitting
    ]
  );

  function startFight() {
    if (!activeFight) {
      return;
    }

    setStartedAt(nowIso());
    setRemainingSeconds(activeFight.timeLimitSeconds);
    setAnswers({});
    setResult(null);
    setSubmitWarning("");
    setSubmitting(false);
    autoSubmittedRef.current = false;
  }

  function switchFight(fightId: UUID) {
    const fight = bossFights.find((candidate) => candidate.id === fightId);
    setActiveFightId(fightId);
    setStartedAt(null);
    setResult(null);
    setSubmitWarning("");
    setSubmitting(false);
    setAnswers({});
    setRemainingSeconds(fight?.timeLimitSeconds ?? 600);
    autoSubmittedRef.current = false;
  }

  function setQuestionAnswer(questionId: UUID) {
    return (nextAnswer: React.SetStateAction<JsonValue>) => {
      setSubmitWarning("");
      setAnswers((previous) => {
        const current = previous[questionId] ?? "";
        const resolvedAnswer =
          typeof nextAnswer === "function" ? nextAnswer(current) : nextAnswer;

        return {
          ...previous,
          [questionId]: resolvedAnswer
        };
      });
    };
  }

  React.useEffect(() => {
    if (!startedAt || !activeFight || result) {
      return;
    }

    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - Date.parse(startedAt)) / 1000);
      const nextRemainingSeconds = Math.max(0, activeFight.timeLimitSeconds - elapsed);
      setRemainingSeconds(nextRemainingSeconds);
      if (nextRemainingSeconds === 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void submitBossFight({ force: true });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activeFight, result, startedAt, submitBossFight]);

  if (!activeFight) {
    return (
      <section
        aria-labelledby="boss-fight-title"
        className="rounded-lg border border-border bg-white/82 p-4 shadow-sm"
      >
        <p className="font-mono text-xs uppercase tracking-normal text-primary">
          Stage 4
        </p>
        <h2 id="boss-fight-title" className="text-2xl font-semibold">
          Boss Fights
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {dataError || "Loading boss fights from the local content bank..."}
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="boss-fight-title"
      className="rounded-lg border border-border bg-white/82 p-4 shadow-sm"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-normal text-primary">
            Stage 4
          </p>
          <h2 id="boss-fight-title" className="text-2xl font-semibold">
            Boss Fights
          </h2>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
            Ten questions, no hints, 70% required. Passing unlocks the next topic
            branch.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs">
          <Clock className="size-4" aria-hidden="true" />
          {formatTime(remainingSeconds)}
        </span>
      </div>

      <div
        aria-label="Boss fight chapters"
        className="mt-4 flex gap-2 overflow-x-auto"
        role="tablist"
      >
        {bossFights.map((fight) => (
          <button
            aria-selected={fight.id === activeFight.id}
            className="min-h-11 shrink-0 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground"
            key={fight.id}
            onClick={() => switchFight(fight.id)}
            role="tab"
            type="button"
          >
            {fight.title}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-md border border-border bg-background p-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">{activeFight.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {activeFight.description}
            </p>
          </div>
          <Button onClick={startFight} type="button">
            <Swords className="size-4" aria-hidden="true" />
            Start
          </Button>
        </div>
      </div>

      {startedAt ? (
        <div className="mt-4 grid gap-3">
          {questions.map((question, index) => (
            <div
              className="grid gap-2 rounded-md border border-border bg-white px-3 py-3 text-sm"
              key={question.id}
            >
              <span className="font-medium">
                {index + 1}. <MathText text={question.promptMarkdown} />
              </span>
              {question.promptLatex ? <MathBlock latex={question.promptLatex} /> : null}
              <AnswerInput
                answer={answers[question.id] ?? ""}
                disabled={Boolean(result) || submitting || remainingSeconds === 0}
                labelPrefix={`Boss fight answer ${index + 1}`}
                onAnswerChange={setQuestionAnswer(question.id)}
                question={question}
              />
              {result ? (
                <QuestionReview
                  index={index}
                  review={result.reviews.find(
                    (candidate) => candidate.question.id === question.id
                  )}
                />
              ) : null}
            </div>
          ))}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div aria-live="polite">
              {result ? (
                <p
                  className={cn(
                    "inline-flex items-center gap-2 text-sm font-medium",
                    result.passed ? "text-primary" : "text-red-700"
                  )}
                >
                  {result.passed ? (
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="size-4" aria-hidden="true" />
                  )}
                  Score {result.scorePercent}% -{" "}
                  {result.passed ? "passed" : "retry anytime"}
                </p>
              ) : submitWarning ? (
                <p className="text-sm font-medium text-amber-800">{submitWarning}</p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No hints or solutions during boss fights.
                </p>
              )}
            </div>
            <Button
              disabled={Boolean(result) || submitting}
              onClick={() => void submitBossFight()}
              type="button"
            >
              {submitting ? "Submitting..." : "Submit boss fight"}
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function QuestionReview({
  index,
  review
}: {
  index: number;
  review?: BossQuestionReview;
}) {
  if (!review) {
    return null;
  }

  return (
    <div
      className={cn(
        "mt-2 rounded-md border px-3 py-3",
        review.correct ? "border-primary/40 bg-primary/5" : "border-red-200 bg-red-50"
      )}
    >
      <p className="flex items-center gap-2 text-sm font-medium">
        {review.correct ? (
          <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
        ) : (
          <ShieldAlert className="size-4 text-red-700" aria-hidden="true" />
        )}
        Question {index + 1}: {review.correct ? "correct" : "needs review"}
      </p>
      <div className="mt-2 grid gap-2 text-sm md:grid-cols-2">
        <div>
          <p className="font-medium">Your answer</p>
          <RenderedAnswer answer={review.answer} question={review.question} />
        </div>
        <div>
          <p className="font-medium">Worked solution</p>
          <MathText
            as="div"
            className="mt-1 text-muted-foreground"
            text={review.question.solutionMarkdown}
          />
          {review.question.solutionLatex ? (
            <MathBlock className="mt-2" latex={review.question.solutionLatex} />
          ) : (
            <AcceptedAnswer question={review.question} />
          )}
        </div>
      </div>
      {!review.correct ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Weak-topic route: revisit {review.question.tags[0] ?? "this topic"} in Learn,
          then retry the boss fight.
        </p>
      ) : null}
    </div>
  );
}

function RenderedAnswer({
  answer,
  question
}: {
  answer: JsonValue;
  question: Question;
}) {
  const latex = answerToLatex(answer, question);
  if (latex) {
    return <MathBlock className="mt-1" latex={latex} />;
  }

  return (
    <p className="mt-1 rounded border border-border bg-white px-3 py-2 font-mono text-xs">
      {stringifyAnswer(answer) || "No answer submitted"}
    </p>
  );
}

function AcceptedAnswer({ question }: { question: Question }) {
  const latex = acceptedAnswerToLatex(question);
  if (!latex) {
    return null;
  }

  return <MathBlock className="mt-2" latex={latex} />;
}

function answerToLatex(answer: JsonValue, question: Question) {
  if (typeof answer !== "string" || answer.trim().length === 0) {
    return "";
  }

  if (question.kind === "numeric" || question.kind === "free-form-latex") {
    return answer;
  }

  if (question.kind === "vector") {
    return `\\begin{pmatrix}${answer.replace(/[()[\]<>]/g, "").replace(/,/g, "\\\\")}\\end{pmatrix}`;
  }

  if (question.kind === "matrix") {
    return `\\begin{pmatrix}${answer.replace(/;/g, "\\\\").replace(/,/g, "&")}\\end{pmatrix}`;
  }

  return "";
}

function acceptedAnswerToLatex(question: Question) {
  const validation = question.validation;
  switch (validation.kind) {
    case "numeric":
      return String(validation.expected);
    case "latex":
      return validation.acceptedLatex[0] ?? "";
    case "vector":
      return `\\begin{pmatrix}${validation.expected.join("\\\\")}\\end{pmatrix}`;
    case "matrix":
      return `\\begin{pmatrix}${validation.expected.map((row) => row.join("&")).join("\\\\")}\\end{pmatrix}`;
    case "step-derivation":
      return validation.steps
        .map((step) => step.acceptedLatex[0] ?? "")
        .filter(Boolean)
        .join("\\\\");
    case "mcq": {
      const correctIds = new Set(validation.correctOptionIds);
      const labels = question.options
        ?.filter((option) => correctIds.has(option.id))
        .map((option) => option.bodyLatex ?? option.bodyMarkdown ?? option.label);
      return labels?.join("\\quad ") ?? "";
    }
  }
}

function isQuestionAnswered(question: Question, answer: JsonValue | undefined) {
  if (answer === undefined || answer === null) {
    return false;
  }

  if (question.kind === "step-derivation" && isJsonObject(answer)) {
    return Object.values(answer).every(
      (value) => typeof value === "string" && value.trim().length > 0
    );
  }

  return typeof answer === "string" ? answer.trim().length > 0 : true;
}

function awardBossPassXpOnce({
  activeFightId,
  addXPEvent,
  attemptsById,
  occurredAt
}: {
  activeFightId: UUID;
  addXPEvent: (event: XPEvent) => void;
  attemptsById: ReturnType<typeof useGameStore.getState>["bossFightAttemptsById"];
  occurredAt: string;
}) {
  const alreadyPassed = Object.values(attemptsById).some(
    (attempt) => attempt.bossFightId === activeFightId && attempt.passed
  );

  if (alreadyPassed) {
    return;
  }

  addXPEvent({
    id: `xp-boss-pass-${activeFightId}`,
    achievementId: `boss-pass-${activeFightId}`,
    amount: BOSS_PASS_XP,
    baseAmount: BOSS_PASS_XP,
    createdAt: occurredAt,
    multiplier: 1,
    occurredAt,
    reason: "achievement",
    updatedAt: occurredAt
  });
}

function stringifyAnswer(answer: JsonValue) {
  if (typeof answer === "string") {
    return answer;
  }

  if (isJsonObject(answer)) {
    return Object.values(answer).map(String).join("; ");
  }

  return Array.isArray(answer) ? answer.map(String).join(", ") : String(answer ?? "");
}

function isJsonObject(value: JsonValue): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}
