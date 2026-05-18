import type {
  ISODateString,
  QuestionAttempt,
  SRSCard,
  SRSReviewGrade,
  UUID
} from "@/lib/content";

export const DEFAULT_EASINESS_FACTOR = 2.5;
export const MIN_EASINESS_FACTOR = 1.3;
export const FIRST_REVIEW_INTERVAL_DAYS = 1;
export const SECOND_REVIEW_INTERVAL_DAYS = 6;

export interface CreateSRSCardOptions {
  id: UUID;
  createdAt?: ISODateString;
}

export interface SRSReviewResult {
  card: SRSCard;
  wasRemembered: boolean;
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function calculateNextEasinessFactor(
  currentEasinessFactor: number,
  grade: SRSReviewGrade
) {
  const next =
    currentEasinessFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  return Math.max(MIN_EASINESS_FACTOR, Number(next.toFixed(2)));
}

export function isCorrectAttempt(attempt: QuestionAttempt) {
  return attempt.result === "correct";
}

export function shouldCreateSRSCardForAttempt(
  attempt: QuestionAttempt,
  existingCard?: SRSCard
) {
  return isCorrectAttempt(attempt) && !existingCard;
}

export function createSRSCardFromAttempt(
  attempt: QuestionAttempt,
  options: CreateSRSCardOptions
): SRSCard {
  if (!isCorrectAttempt(attempt)) {
    throw new Error("SRS cards can only be created from correct attempts.");
  }

  const createdAt = options.createdAt ?? attempt.completedAt;
  const dueAt = addDays(new Date(createdAt), FIRST_REVIEW_INTERVAL_DAYS).toISOString();

  return {
    id: options.id,
    questionId: attempt.questionId,
    topicId: attempt.topicId,
    subTopicId: attempt.subTopicId,
    state: "learning",
    dueAt,
    easinessFactor: DEFAULT_EASINESS_FACTOR,
    intervalDays: FIRST_REVIEW_INTERVAL_DAYS,
    repetitions: 0,
    lapses: 0,
    createdAt,
    updatedAt: createdAt
  };
}

export function reviewSRSCard(
  card: SRSCard,
  grade: SRSReviewGrade,
  reviewedAt: Date = new Date()
): SRSReviewResult {
  const wasRemembered = grade >= 3;
  const easinessFactor = calculateNextEasinessFactor(card.easinessFactor, grade);
  const repetitions = wasRemembered ? card.repetitions + 1 : 0;
  const intervalDays = calculateNextIntervalDays(card, easinessFactor, wasRemembered);
  const reviewedAtIso = reviewedAt.toISOString();

  return {
    wasRemembered,
    card: {
      ...card,
      state: wasRemembered ? "review" : "relearning",
      easinessFactor,
      intervalDays,
      repetitions,
      lapses: wasRemembered ? card.lapses : card.lapses + 1,
      lastGrade: grade,
      lastReviewedAt: reviewedAtIso,
      dueAt: addDays(reviewedAt, intervalDays).toISOString(),
      updatedAt: reviewedAtIso
    }
  };
}

function calculateNextIntervalDays(
  card: SRSCard,
  easinessFactor: number,
  wasRemembered: boolean
) {
  if (!wasRemembered) {
    return FIRST_REVIEW_INTERVAL_DAYS;
  }

  if (card.repetitions === 0) {
    return FIRST_REVIEW_INTERVAL_DAYS;
  }

  if (card.repetitions === 1) {
    return SECOND_REVIEW_INTERVAL_DAYS;
  }

  return Math.max(1, Math.round(card.intervalDays * easinessFactor));
}

export function isSRSCardDue(card: SRSCard, now: Date = new Date()) {
  return new Date(card.dueAt).getTime() <= now.getTime();
}

export function getDueSrsCards(cards: SRSCard[], now: Date = new Date(), limit = 20) {
  return cards
    .filter((card) => isSRSCardDue(card, now))
    .sort((a, b) => {
      const dueDelta = new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime();
      if (dueDelta !== 0) {
        return dueDelta;
      }

      return a.updatedAt.localeCompare(b.updatedAt);
    })
    .slice(0, Math.max(0, limit));
}

export function getDailyWarmupSrsQueue(
  cards: SRSCard[],
  now: Date = new Date(),
  targetCount = 10
) {
  return getDueSrsCards(cards, now, targetCount);
}
