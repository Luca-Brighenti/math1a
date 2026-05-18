import type { Question, SRSCard, UserProgress } from "@/lib/content";
import { getDailyWarmupSrsQueue } from "@/lib/srs";

export interface DailyWarmupPlan {
  dueCards: SRSCard[];
  randomQuestion?: Question;
  targetMinutes: number;
}

export function buildDailyWarmupPlan(
  cards: SRSCard[],
  questions: Question[],
  progress: UserProgress,
  now: Date,
  targetMinutes = 5
): DailyWarmupPlan {
  const dueCards = getDailyWarmupSrsQueue(cards, now, Math.max(1, targetMinutes - 1));
  const randomQuestion = pickUnsolvedQuestionFromMasteredTopic(
    questions,
    progress,
    dateSeed(now)
  );

  return { dueCards, randomQuestion, targetMinutes };
}

export function pickUnsolvedQuestionFromMasteredTopic(
  questions: Question[],
  progress: UserProgress,
  seed: number
) {
  const masteredTopicIds = new Set(progress.masteredTopicIds);
  Object.entries(progress.topicProgress).forEach(([topicId, snapshot]) => {
    if (snapshot.masteryPercent >= 70) {
      masteredTopicIds.add(topicId);
    }
  });

  const candidates = questions.filter(
    (question) =>
      masteredTopicIds.has(question.topicId) &&
      !progress.completedQuestionIds.includes(question.id)
  );

  if (candidates.length === 0) {
    return undefined;
  }

  return candidates[seed % candidates.length];
}

function dateSeed(date: Date) {
  const value = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  return Array.from(value).reduce((sum, char) => sum + char.charCodeAt(0), 0);
}
