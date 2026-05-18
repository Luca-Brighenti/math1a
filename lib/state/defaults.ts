import type { ISODateString, UserProgress, UUID } from "@/lib/content";

export const LOCAL_USER_PROGRESS_ID: UUID = "00000000-0000-4000-8000-000000000001";

export function nowIso(): ISODateString {
  return new Date().toISOString();
}

export function createDefaultUserProgress(createdAt: ISODateString = nowIso()): UserProgress {
  return {
    id: LOCAL_USER_PROGRESS_ID,
    createdAt,
    updatedAt: createdAt,
    totalXp: 0,
    level: 0,
    currentStreakDays: 0,
    masteredTopicIds: [],
    unlockedTopicIds: [],
    completedQuestionIds: [],
    topicProgress: {}
  };
}
