import type { ISODateString, UserProgress, UUID } from "@/lib/content";

export const LOCAL_USER_PROGRESS_ID: UUID = "00000000-0000-4000-8000-000000000001";
export const LOCAL_SETTINGS_ID: UUID = "00000000-0000-4000-8000-000000000002";
export const STABLE_INITIAL_TIMESTAMP: ISODateString = "1970-01-01T00:00:00.000Z";

export function nowIso(): ISODateString {
  return new Date().toISOString();
}

export function createDefaultUserProgress(
  createdAt: ISODateString = STABLE_INITIAL_TIMESTAMP
): UserProgress {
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
