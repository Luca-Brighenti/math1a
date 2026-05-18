import type {
  Achievement,
  AchievementCriterion,
  BossFightAttempt,
  QuestionAttempt,
  UUID,
  UserProgress,
  XPEvent
} from "@/lib/content";

const CREATED_AT = "2026-05-18T00:00:00.000Z";

export interface AchievementEvaluationContext {
  attempts: QuestionAttempt[];
  bossFightAttempts: BossFightAttempt[];
  progress: UserProgress;
  xpEvents: XPEvent[];
}

export const achievementCatalog: Achievement[] = [
  achievement(
    "ach-first-derivative",
    "First Derivative",
    "Complete the first calculus widget.",
    "widget-complete",
    1,
    25,
    "secant-tangent"
  ),
  achievement(
    "ach-epsilon-hunter",
    "Epsilon Hunter",
    "Complete the epsilon-delta widget.",
    "widget-complete",
    1,
    25,
    "limit-explorer"
  ),
  achievement(
    "ach-linearly-independent",
    "Linearly Independent",
    "Solve the matrix transformer challenge.",
    "widget-complete",
    1,
    25,
    "matrix-transformer"
  ),
  achievement(
    "ach-row-reducer",
    "Row Reducer",
    "Complete the Gaussian elimination widget.",
    "widget-complete",
    1,
    25,
    "linear-system-solver"
  ),
  achievement(
    "ach-argand-ranger",
    "Argand Ranger",
    "Complete the complex plane widget.",
    "widget-complete",
    1,
    25,
    "complex-plane"
  ),
  achievement(
    "ach-vector-pilot",
    "Vector Pilot",
    "Complete the 3D vector playground.",
    "widget-complete",
    1,
    25,
    "vector-playground"
  ),
  achievement(
    "ach-riemann-ready",
    "Riemann Ready",
    "Complete the Riemann sum widget.",
    "widget-complete",
    1,
    25,
    "riemann-sum"
  ),
  achievement(
    "ach-implicit-operator",
    "Implicit Operator",
    "Complete the implicit differentiation widget.",
    "widget-complete",
    1,
    25,
    "implicit-differentiation"
  ),
  achievement(
    "ach-rate-runner",
    "Rate Runner",
    "Complete the related rates widget.",
    "widget-complete",
    1,
    25,
    "related-rates"
  ),
  achievement(
    "ach-widget-sampler",
    "Widget Sampler",
    "Complete any 3 interactive widgets.",
    "widget-complete",
    3,
    35
  ),
  achievement(
    "ach-widget-scholar",
    "Widget Scholar",
    "Complete any 6 interactive widgets.",
    "widget-complete",
    6,
    60
  ),
  achievement(
    "ach-widget-master",
    "Widget Master",
    "Complete all 9 Stage 3 widgets.",
    "widget-complete",
    9,
    100
  ),
  achievement(
    "ach-first-correct",
    "First Correct",
    "Answer 1 question correctly.",
    "questions-correct",
    1,
    15
  ),
  achievement(
    "ach-ten-correct",
    "Ten Correct",
    "Answer 10 questions correctly.",
    "questions-correct",
    10,
    40
  ),
  achievement(
    "ach-perfect-start",
    "Perfect Start",
    "Reach 100 XP.",
    "xp-total",
    100,
    20
  ),
  achievement("ach-level-three", "Level Three", "Reach 600 XP.", "xp-total", 600, 60),
  achievement("ach-one-day", "Daily Spark", "Study for 1 day.", "streak", 1, 10),
  achievement(
    "ach-three-day",
    "Three-Day Chain",
    "Reach a 3 day streak.",
    "streak",
    3,
    30
  ),
  achievement(
    "ach-five-day",
    "Five-Day Cap",
    "Reach the maximum streak multiplier.",
    "streak",
    5,
    60
  ),
  achievement(
    "ach-topic-one",
    "Topic Secured",
    "Master one topic.",
    "topic-complete",
    1,
    30
  ),
  achievement(
    "ach-topic-three",
    "Three Topics Secured",
    "Master three topics.",
    "topic-complete",
    3,
    60
  ),
  achievement(
    "ach-first-boss",
    "First Boss Clear",
    "Pass any boss fight.",
    "boss-fight",
    1,
    50
  ),
  achievement(
    "ach-boss-double",
    "Double Boss Clear",
    "Pass two boss fights.",
    "boss-fight",
    2,
    75
  ),
  achievement(
    "ach-boss-perfect",
    "Boss Perfectionist",
    "Score 100% on a boss fight.",
    "boss-fight",
    100,
    100,
    "perfect-score"
  ),
  achievement(
    "ach-no-solution",
    "Independent Solver",
    "Answer 5 questions correctly without viewing solutions.",
    "questions-correct",
    5,
    45,
    "no-solution"
  )
];

export function evaluateAchievements(
  catalog: Achievement[],
  context: AchievementEvaluationContext,
  updatedAt: string
) {
  return catalog.map((achievement) => {
    if (achievement.state === "unlocked") {
      return achievement;
    }

    const progress = Math.max(
      ...achievement.criteria.map((criterion) =>
        evaluateCriterionProgress(criterion, context)
      )
    );
    const clampedProgress = Math.min(100, Math.round(progress));

    return {
      ...achievement,
      state:
        clampedProgress >= 100
          ? "unlocked"
          : clampedProgress > 0
            ? "in-progress"
            : "locked",
      progress: clampedProgress,
      unlockedAt: clampedProgress >= 100 ? updatedAt : achievement.unlockedAt,
      updatedAt
    } satisfies Achievement;
  });
}

export function completedWidgetIdsFromXpEvents(events: XPEvent[]) {
  return events
    .map((event) => event.achievementId)
    .filter((id): id is UUID => Boolean(id?.startsWith("widget-")))
    .map((id) => id.replace(/^widget-/, ""));
}

function evaluateCriterionProgress(
  criterion: AchievementCriterion,
  context: AchievementEvaluationContext
) {
  switch (criterion.kind) {
    case "questions-correct":
      return (
        (countCorrectQuestions(context.attempts, criterion.widgetId) /
          criterion.target) *
        100
      );
    case "streak":
      return (context.progress.currentStreakDays / criterion.target) * 100;
    case "xp-total":
      return (context.progress.totalXp / criterion.target) * 100;
    case "topic-complete":
      return (
        (countMasteredTopics(context.progress, criterion.topicId) / criterion.target) *
        100
      );
    case "widget-complete":
      return (
        (countCompletedWidgets(context.xpEvents, criterion.widgetId) /
          criterion.target) *
        100
      );
    case "boss-fight":
      return bossFightProgress(context.bossFightAttempts, criterion);
  }
}

function achievement(
  id: UUID,
  title: string,
  description: string,
  kind: AchievementCriterion["kind"],
  target: number,
  xpReward: number,
  widgetId?: string
): Achievement {
  return {
    id,
    key: id,
    title,
    description,
    state: "locked",
    criteria: [{ kind, target, widgetId }],
    progress: 0,
    xpReward,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT
  };
}

function countCorrectQuestions(attempts: QuestionAttempt[], mode?: string) {
  const correctAttempts = attempts.filter((attempt) => attempt.result === "correct");
  const filtered =
    mode === "no-solution"
      ? correctAttempts.filter((attempt) => !attempt.solutionShown)
      : correctAttempts;

  return new Set(filtered.map((attempt) => attempt.questionId)).size;
}

function countMasteredTopics(progress: UserProgress, topicId?: UUID) {
  if (topicId) {
    return progress.masteredTopicIds.includes(topicId) ||
      (progress.topicProgress[topicId]?.masteryPercent ?? 0) >= 70
      ? 1
      : 0;
  }

  const topicIds = new Set(progress.masteredTopicIds);
  Object.entries(progress.topicProgress).forEach(([id, snapshot]) => {
    if (snapshot.masteryPercent >= 70) {
      topicIds.add(id);
    }
  });
  return topicIds.size;
}

function countCompletedWidgets(events: XPEvent[], widgetId?: string) {
  const completed = new Set(completedWidgetIdsFromXpEvents(events));
  if (widgetId) {
    return completed.has(widgetId) ? 1 : 0;
  }

  return completed.size;
}

function bossFightProgress(
  attempts: BossFightAttempt[],
  criterion: AchievementCriterion
) {
  if (criterion.widgetId === "perfect-score") {
    return attempts.some((attempt) => attempt.passed && attempt.scorePercent === 100)
      ? 100
      : 0;
  }

  const passed = new Set(
    attempts.filter((attempt) => attempt.passed).map((attempt) => attempt.bossFightId)
  );
  return (passed.size / criterion.target) * 100;
}
