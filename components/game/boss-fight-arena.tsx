"use client";

import { CheckCircle2, Clock, ShieldAlert, Swords } from "lucide-react";
import * as React from "react";
import { Math as InlineMath, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import type { JsonValue, Question, UUID } from "@/lib/content";
import { bossFightQuestions, bossFights, scoreBossFight } from "@/lib/game";
import { validateQuestionAnswer } from "@/lib/math/validation";
import { useGameStore, useProgressStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";
import { cn } from "@/lib/utils";

const allBossQuestions: Question[] = bossFightQuestions;

export function BossFightArena() {
  const [activeFightId, setActiveFightId] = React.useState(bossFights[0]?.id ?? "");
  const [startedAt, setStartedAt] = React.useState<string | null>(null);
  const [answers, setAnswers] = React.useState<Record<UUID, string>>({});
  const [remainingSeconds, setRemainingSeconds] = React.useState(600);
  const [result, setResult] = React.useState<{
    passed: boolean;
    scorePercent: number;
  } | null>(null);
  const completeBossFightAttempt = useGameStore(
    (state) => state.completeBossFightAttempt
  );
  const setTopicMastery = useProgressStore((state) => state.setTopicMastery);
  const activeFight =
    bossFights.find((fight) => fight.id === activeFightId) ?? bossFights[0];
  const questionById = React.useMemo(
    () => new Map(allBossQuestions.map((question) => [question.id, question])),
    []
  );
  const questions = activeFight
    ? activeFight.questionIds
        .map((questionId) => questionById.get(questionId))
        .filter((question): question is Question => Boolean(question))
    : [];

  function startFight() {
    if (!activeFight) {
      return;
    }

    setStartedAt(nowIso());
    setRemainingSeconds(activeFight.timeLimitSeconds);
    setAnswers({});
    setResult(null);
  }

  async function submitBossFight() {
    if (!startedAt || !activeFight) {
      return;
    }

    const outcomes = await Promise.all(
      questions.map(async (question) => {
        const answer: JsonValue = answers[question.id] ?? "";
        const outcome = await validateQuestionAnswer(question, answer);
        return { correct: outcome.correct, questionId: question.id };
      })
    );
    const completedAt = nowIso();
    const correctQuestionIds = outcomes
      .filter((outcome) => outcome.correct)
      .map((outcome) => outcome.questionId);
    const attempt = scoreBossFight(
      activeFight,
      correctQuestionIds,
      startedAt,
      completedAt
    );

    completeBossFightAttempt(attempt, activeFight.unlockTopicIds);
    if (attempt.passed) {
      setTopicMastery(activeFight.topicId, 80);
    }
    setResult({ passed: attempt.passed, scorePercent: attempt.scorePercent });
  }

  React.useEffect(() => {
    if (!startedAt || !activeFight || result) {
      return;
    }

    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - Date.parse(startedAt)) / 1000);
      setRemainingSeconds(Math.max(0, activeFight.timeLimitSeconds - elapsed));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activeFight, result, startedAt]);

  if (!activeFight) {
    return null;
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
            onClick={() => {
              setActiveFightId(fight.id);
              setStartedAt(null);
              setResult(null);
              setAnswers({});
              setRemainingSeconds(fight.timeLimitSeconds);
            }}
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
              {question.kind === "mcq" ? (
                <fieldset className="grid gap-2" disabled={Boolean(result)}>
                  <legend className="sr-only">
                    Boss fight answer {index + 1} choices
                  </legend>
                  {question.options?.map((option) => (
                    <label
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-border bg-background px-3 py-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/25"
                      key={option.id}
                    >
                      <input
                        checked={answers[question.id] === option.id}
                        className="size-4 accent-primary"
                        name={question.id}
                        onChange={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            [question.id]: option.id
                          }))
                        }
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
              ) : (
                <input
                  aria-label={`Boss fight answer ${index + 1}`}
                  className="min-h-11 rounded-md border border-border bg-background px-3 py-2 font-mono outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                  disabled={Boolean(result)}
                  inputMode={question.kind === "numeric" ? "decimal" : "text"}
                  onChange={(event) =>
                    setAnswers((previous) => ({
                      ...previous,
                      [question.id]: event.target.value
                    }))
                  }
                  value={answers[question.id] ?? ""}
                />
              )}
            </div>
          ))}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
            ) : (
              <p className="text-sm text-muted-foreground">
                No hints or solutions during boss fights.
              </p>
            )}
            <Button disabled={Boolean(result)} onClick={submitBossFight} type="button">
              Submit boss fight
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}
