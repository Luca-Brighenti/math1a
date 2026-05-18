import { describe, expect, it } from "vitest";
import type { QuestionAttempt, SRSCard } from "@/lib/content";
import {
  calculateNextEasinessFactor,
  createSRSCardFromAttempt,
  getDailyWarmupSrsQueue,
  reviewSRSCard,
  shouldCreateSRSCardForAttempt
} from "@/lib/srs";

const correctAttempt: QuestionAttempt = {
  id: "10000000-0000-4000-8000-000000000001",
  questionId: "10000000-0000-4000-8000-000000000002",
  topicId: "10000000-0000-4000-8000-000000000003",
  subTopicId: "10000000-0000-4000-8000-000000000004",
  result: "correct",
  submittedAnswer: "\\frac{1}{2}",
  attemptNumber: 1,
  hintCount: 0,
  solutionShown: false,
  firstTry: true,
  xpAwarded: 10,
  startedAt: "2026-05-18T00:00:00.000Z",
  completedAt: "2026-05-18T00:03:00.000Z",
  durationMs: 180000,
  createdAt: "2026-05-18T00:00:00.000Z",
  updatedAt: "2026-05-18T00:03:00.000Z"
};

function makeCard(overrides: Partial<SRSCard> = {}): SRSCard {
  return {
    id: "20000000-0000-4000-8000-000000000001",
    questionId: correctAttempt.questionId,
    topicId: correctAttempt.topicId,
    subTopicId: correctAttempt.subTopicId,
    state: "review",
    dueAt: "2026-05-18T00:00:00.000Z",
    easinessFactor: 2.5,
    intervalDays: 1,
    repetitions: 0,
    lapses: 0,
    createdAt: "2026-05-18T00:00:00.000Z",
    updatedAt: "2026-05-18T00:00:00.000Z",
    ...overrides
  };
}

describe("SM-2 card creation", () => {
  it("creates an SRS card after a first correct attempt", () => {
    expect(shouldCreateSRSCardForAttempt(correctAttempt)).toBe(true);

    const card = createSRSCardFromAttempt(correctAttempt, {
      id: "20000000-0000-4000-8000-000000000002"
    });

    expect(card).toMatchObject({
      questionId: correctAttempt.questionId,
      topicId: correctAttempt.topicId,
      subTopicId: correctAttempt.subTopicId,
      state: "learning",
      easinessFactor: 2.5,
      intervalDays: 1,
      repetitions: 0
    });
    expect(card.dueAt).toBe("2026-05-19T00:03:00.000Z");
  });

  it("does not create a duplicate card when one already exists", () => {
    expect(shouldCreateSRSCardForAttempt(correctAttempt, makeCard())).toBe(false);
  });
});

describe("SM-2 review scheduling", () => {
  it("updates easiness with the classic SM-2 formula and floor", () => {
    expect(calculateNextEasinessFactor(2.5, 5)).toBe(2.6);
    expect(calculateNextEasinessFactor(2.5, 4)).toBe(2.5);
    expect(calculateNextEasinessFactor(1.31, 0)).toBe(1.3);
  });

  it("uses first, second, then easiness-scaled intervals for remembered cards", () => {
    const reviewedAt = new Date("2026-05-18T00:00:00.000Z");
    const first = reviewSRSCard(makeCard({ repetitions: 0 }), 5, reviewedAt).card;
    const second = reviewSRSCard(first, 5, reviewedAt).card;
    const third = reviewSRSCard(second, 5, reviewedAt).card;

    expect(first.intervalDays).toBe(1);
    expect(first.repetitions).toBe(1);
    expect(second.intervalDays).toBe(6);
    expect(second.repetitions).toBe(2);
    expect(third.intervalDays).toBe(17);
    expect(third.repetitions).toBe(3);
  });

  it("resets repetitions and records a lapse for forgotten cards", () => {
    const reviewed = reviewSRSCard(
      makeCard({ repetitions: 4, intervalDays: 21, lapses: 1 }),
      2,
      new Date("2026-05-18T00:00:00.000Z")
    );

    expect(reviewed.wasRemembered).toBe(false);
    expect(reviewed.card).toMatchObject({
      state: "relearning",
      repetitions: 0,
      intervalDays: 1,
      lapses: 2,
      lastGrade: 2
    });
  });
});

describe("daily warmup queue", () => {
  it("returns only due cards in due-date order", () => {
    const now = new Date("2026-05-18T12:00:00.000Z");
    const cards = [
      makeCard({
        id: "20000000-0000-4000-8000-000000000010",
        dueAt: "2026-05-20T00:00:00.000Z"
      }),
      makeCard({
        id: "20000000-0000-4000-8000-000000000011",
        dueAt: "2026-05-18T08:00:00.000Z"
      }),
      makeCard({
        id: "20000000-0000-4000-8000-000000000012",
        dueAt: "2026-05-17T08:00:00.000Z"
      })
    ];

    expect(getDailyWarmupSrsQueue(cards, now, 10).map((card) => card.id)).toEqual([
      "20000000-0000-4000-8000-000000000012",
      "20000000-0000-4000-8000-000000000011"
    ]);
  });
});
