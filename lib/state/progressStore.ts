import { create } from "zustand";
import type {
  ISODateString,
  LocalDateString,
  QuestionAttempt,
  SRSCard,
  TopicProgressSnapshot,
  UserProgress,
  UUID
} from "@/lib/content";
import { calculateLevelFromTotalXp } from "@/lib/game/xp";
import { createDefaultUserProgress, nowIso } from "./defaults";

export interface ProgressStoreState {
  progress: UserProgress;
  attemptsById: Record<UUID, QuestionAttempt>;
  srsCardsById: Record<UUID, SRSCard>;
  isHydrated: boolean;
  setHydrated: (isHydrated: boolean) => void;
  applyProgress: (progress: UserProgress) => void;
  applySrsCards: (cards: SRSCard[]) => void;
  addXp: (amount: number, updatedAt?: ISODateString) => void;
  setStreakDays: (
    currentStreakDays: number,
    lastStudyDate?: LocalDateString,
    updatedAt?: ISODateString
  ) => void;
  upsertAttempt: (attempt: QuestionAttempt) => void;
  upsertSrsCard: (card: SRSCard) => void;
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
  srsCardsById: {},
  isHydrated: false,
  setHydrated: (isHydrated) => set({ isHydrated }),
  applyProgress: (progress) => set({ progress }),
  applySrsCards: (cards) =>
    set({
      srsCardsById: Object.fromEntries(cards.map((card) => [card.id, card]))
    }),
  addXp: (amount, updatedAt = nowIso()) =>
    set((state) => {
      const totalXp = Math.max(0, state.progress.totalXp + amount);

      return {
        progress: {
          ...state.progress,
          totalXp,
          level: calculateLevelFromTotalXp(totalXp),
          updatedAt
        }
      };
    }),
  setStreakDays: (currentStreakDays, lastStudyDate, updatedAt = nowIso()) =>
    set((state) => ({
      progress: {
        ...state.progress,
        currentStreakDays: Math.max(0, currentStreakDays),
        lastStudyDate,
        updatedAt
      }
    })),
  upsertAttempt: (attempt) =>
    set((state) => ({
      attemptsById: {
        ...state.attemptsById,
        [attempt.id]: attempt
      }
    })),
  upsertSrsCard: (card) =>
    set((state) => ({
      srsCardsById: {
        ...state.srsCardsById,
        [card.id]: card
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
        completedQuestionIds: upsertUnique(
          state.progress.completedQuestionIds,
          questionId
        )
      }
    })),
  resetProgress: () =>
    set({
      progress: createDefaultUserProgress(nowIso()),
      attemptsById: {},
      srsCardsById: {},
      isHydrated: false
    })
}));
