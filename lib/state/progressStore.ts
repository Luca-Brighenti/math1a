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
import { loadProgressSnapshot, persistProgressSnapshot } from "./persistence";

export interface ProgressStoreState {
  progress: UserProgress;
  attemptsById: Record<UUID, QuestionAttempt>;
  srsCardsById: Record<UUID, SRSCard>;
  isHydrated: boolean;
  setHydrated: (isHydrated: boolean) => void;
  hydrateProgress: () => Promise<void>;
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
  setSubLessonMastery: (
    subLessonId: UUID,
    masteryPercent: number,
    rollup: { topicId: UUID; subLessonIds: UUID[] }
  ) => void;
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

export const useProgressStore = create<ProgressStoreState>()((set, get) => ({
  progress: createDefaultUserProgress(),
  attemptsById: {},
  srsCardsById: {},
  isHydrated: false,
  setHydrated: (isHydrated) => set({ isHydrated }),
  hydrateProgress: async () => {
    try {
      const snapshot = await loadProgressSnapshot();
      if (snapshot) {
        set({
          progress: snapshot.progress,
          attemptsById: snapshot.attemptsById,
          srsCardsById: snapshot.srsCardsById,
          isHydrated: true
        });
        return;
      }
    } catch {
      // Keep the app usable if IndexedDB is temporarily unavailable.
    }
    set({ isHydrated: true });
  },
  applyProgress: (progress) => {
    set({ progress });
    persistProgressSnapshot(get());
  },
  applySrsCards: (cards) => {
    set({
      srsCardsById: Object.fromEntries(cards.map((card) => [card.id, card]))
    });
    persistProgressSnapshot(get());
  },
  addXp: (amount, updatedAt = nowIso()) => {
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
    });
    persistProgressSnapshot(get());
  },
  setStreakDays: (currentStreakDays, lastStudyDate, updatedAt = nowIso()) => {
    set((state) => ({
      progress: {
        ...state.progress,
        currentStreakDays: Math.max(0, currentStreakDays),
        lastStudyDate,
        updatedAt
      }
    }));
    persistProgressSnapshot(get());
  },
  upsertAttempt: (attempt) => {
    set((state) => ({
      attemptsById: {
        ...state.attemptsById,
        [attempt.id]: attempt
      }
    }));
    persistProgressSnapshot(get());
  },
  upsertSrsCard: (card) => {
    set((state) => ({
      srsCardsById: {
        ...state.srsCardsById,
        [card.id]: card
      }
    }));
    persistProgressSnapshot(get());
  },
  setTopicMastery: (topicId, masteryPercent) => {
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
    });
    persistProgressSnapshot(get());
  },
  setSubLessonMastery: (subLessonId, masteryPercent, rollup) => {
    set((state) => {
      const updatedAt = nowIso();
      const topicProgress = { ...state.progress.topicProgress };
      const snapshotFor = (id: UUID): TopicProgressSnapshot =>
        topicProgress[id] ?? {
          topicId: id,
          masteryPercent: 0,
          correctCount: 0,
          attemptedCount: 0
        };

      topicProgress[subLessonId] = {
        ...snapshotFor(subLessonId),
        masteryPercent: clampMastery(masteryPercent),
        lastStudiedAt: updatedAt
      };

      // Cascade upward: the parent chapter mastery is the average charge
      // across all of its sub-lessons.
      const chapterAverage =
        rollup.subLessonIds.length > 0
          ? rollup.subLessonIds.reduce(
              (sum, id) => sum + (topicProgress[id]?.masteryPercent ?? 0),
              0
            ) / rollup.subLessonIds.length
          : 0;
      topicProgress[rollup.topicId] = {
        ...snapshotFor(rollup.topicId),
        masteryPercent: clampMastery(chapterAverage),
        lastStudiedAt: updatedAt
      };

      return {
        progress: { ...state.progress, updatedAt, topicProgress }
      };
    });
    persistProgressSnapshot(get());
  },
  unlockTopic: (topicId) => {
    set((state) => ({
      progress: {
        ...state.progress,
        updatedAt: nowIso(),
        unlockedTopicIds: upsertUnique(state.progress.unlockedTopicIds, topicId)
      }
    }));
    persistProgressSnapshot(get());
  },
  markQuestionCompleted: (questionId) => {
    set((state) => ({
      progress: {
        ...state.progress,
        updatedAt: nowIso(),
        completedQuestionIds: upsertUnique(
          state.progress.completedQuestionIds,
          questionId
        )
      }
    }));
    persistProgressSnapshot(get());
  },
  resetProgress: () => {
    set({
      progress: createDefaultUserProgress(nowIso()),
      attemptsById: {},
      srsCardsById: {},
      isHydrated: true
    });
    persistProgressSnapshot(get());
  }
}));
