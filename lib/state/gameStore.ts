import { create } from "zustand";
import type { Achievement, UUID, XPEvent } from "@/lib/content";
import { calculateLevelFromTotalXp } from "@/lib/game";
import { nowIso } from "./defaults";

export interface GameStoreState {
  xpEventsById: Record<UUID, XPEvent>;
  achievementsById: Record<UUID, Achievement>;
  totalXp: number;
  level: number;
  currentStreakDays: number;
  addXPEvent: (event: XPEvent) => void;
  setLevel: (level: number) => void;
  setStreakDays: (currentStreakDays: number) => void;
  upsertAchievement: (achievement: Achievement) => void;
  unlockAchievement: (achievementId: UUID, unlockedAt?: string) => void;
  resetGameState: () => void;
}

export const useGameStore = create<GameStoreState>()((set) => ({
  xpEventsById: {},
  achievementsById: {},
  totalXp: 0,
  level: 0,
  currentStreakDays: 0,
  addXPEvent: (event) =>
    set((state) => {
      const totalXp = state.totalXp + event.amount;

      return {
        xpEventsById: {
          ...state.xpEventsById,
          [event.id]: event
        },
        totalXp,
        level: calculateLevelFromTotalXp(totalXp)
      };
    }),
  setLevel: (level) => set({ level: Math.max(0, level) }),
  setStreakDays: (currentStreakDays) =>
    set({ currentStreakDays: Math.max(0, currentStreakDays) }),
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
      achievementsById: {},
      totalXp: 0,
      level: 0,
      currentStreakDays: 0
    })
}));
