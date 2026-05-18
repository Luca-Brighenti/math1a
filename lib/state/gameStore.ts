import { create } from "zustand";
import type { Achievement, BossFightAttempt, UUID, XPEvent } from "@/lib/content";
import { nowIso } from "./defaults";
import { useProgressStore } from "./progressStore";

export interface GameStoreState {
  xpEventsById: Record<UUID, XPEvent>;
  achievementsById: Record<UUID, Achievement>;
  bossFightAttemptsById: Record<UUID, BossFightAttempt>;
  addXPEvent: (event: XPEvent) => void;
  completeBossFightAttempt: (
    attempt: BossFightAttempt,
    unlockTopicIds?: UUID[]
  ) => void;
  syncAchievements: (achievements: Achievement[]) => void;
  upsertAchievement: (achievement: Achievement) => void;
  unlockAchievement: (achievementId: UUID, unlockedAt?: string) => void;
  resetGameState: () => void;
}

export const useGameStore = create<GameStoreState>()((set) => ({
  xpEventsById: {},
  achievementsById: {},
  bossFightAttemptsById: {},
  addXPEvent: (event) => {
    let shouldApplyXp = false;

    set((state) => {
      if (state.xpEventsById[event.id]) {
        return state;
      }

      shouldApplyXp = true;
      return {
        xpEventsById: {
          ...state.xpEventsById,
          [event.id]: event
        }
      };
    });

    if (shouldApplyXp) {
      useProgressStore.getState().addXp(event.amount, event.occurredAt);
    }
  },
  upsertAchievement: (achievement) =>
    set((state) => ({
      achievementsById: {
        ...state.achievementsById,
        [achievement.id]: achievement
      }
    })),
  syncAchievements: (achievements) =>
    set((state) => ({
      achievementsById: achievements.reduce<Record<UUID, Achievement>>(
        (byId, achievement) => ({
          ...byId,
          [achievement.id]: achievement
        }),
        state.achievementsById
      )
    })),
  completeBossFightAttempt: (attempt, unlockTopicIds = []) => {
    set((state) => ({
      bossFightAttemptsById: {
        ...state.bossFightAttemptsById,
        [attempt.id]: attempt
      }
    }));

    if (attempt.passed) {
      unlockTopicIds.forEach((topicId) =>
        useProgressStore.getState().unlockTopic(topicId)
      );
    }
  },
  unlockAchievement: (achievementId, unlockedAt = nowIso()) =>
    set((state) => {
      const achievement = state.achievementsById[achievementId];
      if (!achievement) {
        return state;
      }

      return {
        achievementsById: {
          ...state.achievementsById,
          [achievementId]: {
            ...achievement,
            state: "unlocked",
            progress: 100,
            unlockedAt,
            updatedAt: unlockedAt
          }
        }
      };
    }),
  resetGameState: () =>
    set({
      xpEventsById: {},
      achievementsById: {},
      bossFightAttemptsById: {}
    })
}));
