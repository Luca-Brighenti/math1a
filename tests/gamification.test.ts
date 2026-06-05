import { describe, expect, it } from "vitest";
import {
  bossFights,
  bossFightQuestions,
  buildDailyWarmupPlan,
  scoreBossFight
} from "@/lib/game";
import { createDefaultUserProgress } from "@/lib/state/defaults";

const now = "2026-05-19T00:00:00.000Z";

describe("Stage 4 gamification rules", () => {
  it("scores boss fights at 70 percent as passing", () => {
    const fight = bossFights[0];
    if (!fight) {
      throw new Error("Missing boss fight fixture.");
    }

    const correctQuestionIds = fight.questionIds.slice(0, 7);
    const attempt = scoreBossFight(fight, correctQuestionIds, now, now);

    expect(fight.questionIds).toHaveLength(10);
    expect(bossFightQuestions).toHaveLength(1616);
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
