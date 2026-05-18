import { create } from "zustand";
import type { Achievement, UUID, XPEvent } from "@/lib/content";
import { nowIso } from "./defaults";
import { useProgressStore } from "./progressStore";

export interface GameStoreState {
  xpEventsById: Record<UUID, XPEvent>;
  achievementsById: Record<UUID, Achievement>;
  addXPEvent: (event: XPEvent) => void;
  upsertAchievement: (achievement: Achievement) => void;
  unlockAchievement: (achievementId: UUID, unlockedAt?: string) => void;
  resetGameState: () => void;
}

export const useGameStore = create<GameStoreState>()((set) => ({
  xpEventsById: {},
  achievementsById: {},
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
      achievementsById: {}
    })
}));
