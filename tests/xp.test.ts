import { describe, expect, it } from "vitest";
import {
  calculateLevelFromTotalXp,
  calculateNextStreakDays,
  calculateQuestionBaseXp,
  calculateQuestionXpAward,
  calculateStreakMultiplier,
  levelThreshold
} from "@/lib/game";

describe("XP rules", () => {
  it("awards 10 times difficulty for first-try correct answers", () => {
    expect(
      calculateQuestionBaseXp({
        difficulty: 3,
        correct: true,
        firstTry: true,
        hintCount: 0,
        solutionShown: false,
        streakDays: 0
      })
    ).toBe(30);
  });

  it("awards 5 times difficulty after a hint or later try", () => {
    expect(
      calculateQuestionBaseXp({
        difficulty: 2,
        correct: true,
        firstTry: false,
        hintCount: 0,
        solutionShown: false,
        streakDays: 0
      })
    ).toBe(10);
  });

  it("awards one base XP after the solution has been shown", () => {
    expect(
      calculateQuestionBaseXp({
        difficulty: 3,
        correct: true,
        firstTry: false,
        hintCount: 2,
        solutionShown: true,
        streakDays: 0
      })
    ).toBe(1);
  });

  it("caps the streak multiplier at a 100 percent bonus", () => {
    expect(calculateStreakMultiplier(0)).toBe(1);
    expect(calculateStreakMultiplier(3)).toBe(1.6);
    expect(calculateStreakMultiplier(9)).toBe(2);
  });

  it("applies the streak multiplier to the final award", () => {
    expect(
      calculateQuestionXpAward({
        difficulty: 2,
        correct: true,
        firstTry: true,
        hintCount: 0,
        solutionShown: false,
        streakDays: 2
      })
    ).toMatchObject({
      amount: 28,
      baseAmount: 20,
      multiplier: 1.4,
      reason: "question-first-try"
    });
  });

  it("keeps solution-shown attempts at one XP even during a streak", () => {
    expect(
      calculateQuestionXpAward({
        difficulty: 3,
        correct: true,
        firstTry: false,
        hintCount: 2,
        solutionShown: true,
        streakDays: 5
      })
    ).toMatchObject({
      amount: 1,
      baseAmount: 1,
      multiplier: 1,
      reason: "question-after-solution"
    });
  });
});

describe("level thresholds", () => {
  it("uses n(n+1)50 as the total XP threshold for level n", () => {
    expect(levelThreshold(0)).toBe(0);
    expect(levelThreshold(1)).toBe(100);
    expect(levelThreshold(2)).toBe(300);
    expect(levelThreshold(5)).toBe(1500);
  });

  it("returns the highest level whose threshold has been reached", () => {
    expect(calculateLevelFromTotalXp(99)).toBe(0);
    expect(calculateLevelFromTotalXp(100)).toBe(1);
    expect(calculateLevelFromTotalXp(299)).toBe(1);
    expect(calculateLevelFromTotalXp(300)).toBe(2);
  });
});

describe("daily streaks", () => {
  it("starts, maintains, increments, and resets streaks from local dates", () => {
    expect(calculateNextStreakDays(0, undefined, "2026-05-18")).toBe(1);
    expect(calculateNextStreakDays(4, "2026-05-18", "2026-05-18")).toBe(4);
    expect(calculateNextStreakDays(4, "2026-05-18", "2026-05-19")).toBe(5);
    expect(calculateNextStreakDays(4, "2026-05-18", "2026-05-21")).toBe(1);
  });
});
