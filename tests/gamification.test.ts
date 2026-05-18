import { describe, expect, it } from "vitest";
import type { QuestionAttempt, UserProgress, XPEvent } from "@/lib/content";
import {
  achievementCatalog,
  bossFights,
  bossFightQuestions,
  buildDailyWarmupPlan,
  evaluateAchievements,
  scoreBossFight
} from "@/lib/game";
import { createDefaultUserProgress } from "@/lib/state/defaults";

const now = "2026-05-19T00:00:00.000Z";

describe("Stage 4 gamification rules", () => {
  it("generates about 25 achievements and unlocks criteria from live progress", () => {
    const progress: UserProgress = {
      ...createDefaultUserProgress(now),
      totalXp: 120,
      currentStreakDays: 5,
      topicProgress: {
        "topic-1": {
          topicId: "topic-1",
          masteryPercent: 75,
          correctCount: 4,
          attemptedCount: 5
        }
      }
    };
    const attempts: QuestionAttempt[] = [
      makeCorrectAttempt("q1"),
      makeCorrectAttempt("q2"),
      makeCorrectAttempt("q3"),
      makeCorrectAttempt("q4"),
      makeCorrectAttempt("q5")
    ];
    const xpEvents: XPEvent[] = [
      makeWidgetXp("complex-plane"),
      makeWidgetXp("limit-explorer"),
      makeWidgetXp("riemann-sum")
    ];

    const evaluated = evaluateAchievements(
      achievementCatalog,
      {
        attempts,
        bossFightAttempts: [],
        progress,
        xpEvents
      },
      now
    );

    expect(evaluated).toHaveLength(25);
    expect(
      evaluated.find((achievement) => achievement.id === "ach-five-day")
    ).toMatchObject({
      state: "unlocked",
      progress: 100
    });
    expect(
      evaluated.find((achievement) => achievement.id === "ach-widget-sampler")
    ).toMatchObject({
      state: "unlocked",
      progress: 100
    });
  });

  it("scores boss fights at 70 percent as passing", () => {
    const fight = bossFights[0];
    if (!fight) {
      throw new Error("Missing boss fight fixture.");
    }

    const correctQuestionIds = fight.questionIds.slice(0, 7);
    const attempt = scoreBossFight(fight, correctQuestionIds, now, now);

    expect(fight.questionIds).toHaveLength(10);
    expect(bossFightQuestions).toHaveLength(1640);
    expect(bossFights.every((bossFight) => bossFight.questionIds.length === 10)).toBe(
      true
    );
    expect(attempt).toMatchObject({
      scorePercent: 70,
      passed: true
    });
  });

  it("builds daily warmup from due SRS plus an unsolved mastered-topic question", () => {
    const question = bossFightQuestions[0];
    if (!question) {
      throw new Error("Missing boss question fixture.");
    }

    const progress = {
      ...createDefaultUserProgress(now),
      topicProgress: {
        [question.topicId]: {
          topicId: question.topicId,
          masteryPercent: 80,
          correctCount: 8,
          attemptedCount: 10
        }
      }
    };

    const plan = buildDailyWarmupPlan([], [question], progress, new Date(now), 5);

    expect(plan.targetMinutes).toBe(5);
    expect(plan.randomQuestion?.id).toBe(question.id);
  });
});

function makeCorrectAttempt(questionId: string): QuestionAttempt {
  return {
    id: `attempt-${questionId}`,
    questionId,
    topicId: "topic-1",
    subTopicId: "subtopic-1",
    result: "correct",
    submittedAnswer: "1",
    attemptNumber: 1,
    hintCount: 0,
    solutionShown: false,
    firstTry: true,
    xpAwarded: 10,
    startedAt: now,
    completedAt: now,
    durationMs: 1000,
    createdAt: now,
    updatedAt: now
  };
}

function makeWidgetXp(widgetId: string): XPEvent {
  return {
    id: `event-${widgetId}`,
    createdAt: now,
    updatedAt: now,
    occurredAt: now,
    reason: "achievement",
    amount: 10,
    baseAmount: 10,
    multiplier: 1,
    achievementId: `widget-${widgetId}`
  };
}
