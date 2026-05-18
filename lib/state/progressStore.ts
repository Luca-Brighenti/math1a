import { create } from "zustand";
import type {
  QuestionAttempt,
  TopicProgressSnapshot,
  UserProgress,
  UUID
} from "@/lib/content";
import { createDefaultUserProgress, nowIso } from "./defaults";

export interface ProgressStoreState {
  progress: UserProgress;
  attemptsById: Record<UUID, QuestionAttempt>;
  isHydrated: boolean;
  setHydrated: (isHydrated: boolean) => void;
  applyProgress: (progress: UserProgress) => void;
  upsertAttempt: (attempt: QuestionAttempt) => void;
  setTopicMastery: (topicId: UUID, masteryPercent: number) => void;
  unlockTopic: (topicId: UUID) => void;
  markQuestionCompleted: (questionId: UUID) => void;
  resetProgress: () => void;
}

function clampMastery(masteryPercent: number) {
  return Math.max(0, Math.min(100, masteryPercent));
}

function upsertUnique(values: UUID[], value: UUID) {
  return values.includes(value) ? values : [...values, value];
}

export const useProgressStore = create<ProgressStoreState>()((set) => ({
  progress: createDefaultUserProgress(),
  attemptsById: {},
  isHydrated: false,
  setHydrated: (isHydrated) => set({ isHydrated }),
  applyProgress: (progress) => set({ progress }),
  upsertAttempt: (attempt) =>
    set((state) => ({
      attemptsById: {
        ...state.attemptsById,
        [attempt.id]: attempt
      }
    })),
  setTopicMastery: (topicId, masteryPercent) =>
    set((state) => {
      const updatedAt = nowIso();
      const previous: TopicProgressSnapshot = state.progress.topicProgress[topicId] ?? {
        topicId,
        masteryPercent: 0,
        correctCount: 0,
        attemptedCount: 0
      };

      return {
        progress: {
          ...state.progress,
          updatedAt,
          topicProgress: {
            ...state.progress.topicProgress,
            [topicId]: {
              ...previous,
              masteryPercent: clampMastery(masteryPercent),
              lastStudiedAt: updatedAt
            }
          }
        }
      };
    }),
  unlockTopic: (topicId) =>
    set((state) => ({
      progress: {
        ...state.progress,
        updatedAt: nowIso(),
        unlockedTopicIds: upsertUnique(state.progress.unlockedTopicIds, topicId)
      }
    })),
  markQuestionCompleted: (questionId) =>
    set((state) => ({
      progress: {
        ...state.progress,
        updatedAt: nowIso(),
        completedQuestionIds: upsertUnique(state.progress.completedQuestionIds, questionId)
      }
    })),
  resetProgress: () =>
    set({
      progress: createDefaultUserProgress(),
      attemptsById: {},
      isHydrated: false
    })
}));
