import type { SubLesson, UserProgress } from "@/lib/content";

/** Mastery percentage recorded for a single sub-lesson. */
export function subLessonMastery(subLessonId: string, progress: UserProgress): number {
  return progress.topicProgress[subLessonId]?.masteryPercent ?? 0;
}

/**
 * Aggregate chapter mastery: the average charge across a chapter's
 * sub-lessons. Completing sub-lessons rolls up into the parent chapter card.
 */
export function chapterMastery(
  subLessons: SubLesson[],
  progress: UserProgress
): number {
  if (subLessons.length === 0) {
    return 0;
  }
  const total = subLessons.reduce(
    (sum, subLesson) => sum + subLessonMastery(subLesson.id, progress),
    0
  );
  return Math.round(total / subLessons.length);
}

/** The first sub-lesson not yet fully mastered, scanned in chapter order. */
export function nextIncompleteSubLesson(
  subLessons: SubLesson[],
  progress: UserProgress
): SubLesson | undefined {
  return [...subLessons]
    .sort((a, b) => a.order - b.order)
    .find((subLesson) => subLessonMastery(subLesson.id, progress) < 100);
}
