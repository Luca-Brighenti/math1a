import type { Difficulty, LocalDateString, XPEventReason } from "@/lib/content";

export const FIRST_TRY_XP_MULTIPLIER = 10;
export const AFTER_HINT_XP_MULTIPLIER = 5;
export const AFTER_SOLUTION_XP = 1;
export const STREAK_BONUS_PER_DAY = 0.2;
export const MAX_STREAK_BONUS_DAYS = 5;

export interface QuestionXpInput {
  difficulty: Difficulty;
  correct: boolean;
  firstTry: boolean;
  hintCount: number;
  solutionShown: boolean;
  streakDays: number;
}

export interface QuestionXpAward {
  amount: number;
  baseAmount: number;
  multiplier: number;
  reason: XPEventReason;
}

export interface LevelProgress {
  level: number;
  currentThreshold: number;
  nextLevel: number;
  nextThreshold: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
}

export function calculateQuestionBaseXp(input: QuestionXpInput) {
  if (!input.correct) {
    return 0;
  }

  if (input.solutionShown) {
    return AFTER_SOLUTION_XP;
  }

  if (input.firstTry && input.hintCount === 0) {
    return FIRST_TRY_XP_MULTIPLIER * input.difficulty;
  }

  return AFTER_HINT_XP_MULTIPLIER * input.difficulty;
}

export function getQuestionXpReason(input: QuestionXpInput): XPEventReason {
  if (input.solutionShown) {
    return "question-after-solution";
  }

  if (input.firstTry && input.hintCount === 0) {
    return "question-first-try";
  }

  return "question-after-hint";
}

export function calculateStreakMultiplier(streakDays: number) {
  const eligibleDays = Math.min(
    Math.max(0, Math.floor(streakDays)),
    MAX_STREAK_BONUS_DAYS
  );
  return 1 + eligibleDays * STREAK_BONUS_PER_DAY;
}

export function calculateQuestionXpAward(input: QuestionXpInput): QuestionXpAward {
  const baseAmount = calculateQuestionBaseXp(input);
  const reason = getQuestionXpReason(input);
  const multiplier =
    reason === "question-after-solution"
      ? 1
      : calculateStreakMultiplier(input.streakDays);

  return {
    amount: Math.round(baseAmount * multiplier),
    baseAmount,
    multiplier,
    reason
  };
}

export function levelThreshold(level: number) {
  const normalizedLevel = Math.max(0, Math.floor(level));
  return normalizedLevel * (normalizedLevel + 1) * 50;
}

export function calculateLevelFromTotalXp(totalXp: number) {
  const xp = Math.max(0, totalXp);
  return Math.floor((-1 + Math.sqrt(1 + (4 * xp) / 50)) / 2);
}

export function getLevelProgress(totalXp: number): LevelProgress {
  const level = calculateLevelFromTotalXp(totalXp);
  const currentThreshold = levelThreshold(level);
  const nextLevel = level + 1;
  const nextThreshold = levelThreshold(nextLevel);

  return {
    level,
    currentThreshold,
    nextLevel,
    nextThreshold,
    xpIntoLevel: Math.max(0, totalXp - currentThreshold),
    xpForNextLevel: nextThreshold - currentThreshold
  };
}

export function toLocalDateString(date: Date): LocalDateString {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function localDateToUtcDay(dateString: LocalDateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) {
    throw new Error(`Invalid local date string: ${dateString}`);
  }

  return Date.UTC(year, month - 1, day) / 86_400_000;
}

export function calculateNextStreakDays(
  previousStreakDays: number,
  lastStudyDate: LocalDateString | undefined,
  activityDate: LocalDateString
) {
  if (!lastStudyDate) {
    return 1;
  }

  if (lastStudyDate === activityDate) {
    return Math.max(1, previousStreakDays);
  }

  const dayDelta = localDateToUtcDay(activityDate) - localDateToUtcDay(lastStudyDate);
  if (dayDelta === 1) {
    return Math.max(0, previousStreakDays) + 1;
  }

  if (dayDelta < 0) {
    return Math.max(0, previousStreakDays);
  }

  return 1;
}
