import { create } from "zustand";
import type { BossFightAttempt, UUID, XPEvent } from "@/lib/content";
import {
  loadGameSnapshot,
  persistGameSnapshot,
  type GamePersistenceSnapshot
} from "./persistence";
import { useProgressStore } from "./progressStore";

export interface GameStoreState {
  xpEventsById: Record<UUID, XPEvent>;
  bossFightAttemptsById: Record<UUID, BossFightAttempt>;
  isHydrated: boolean;
  hydrateGameState: () => Promise<void>;
  addXPEvent: (event: XPEvent) => void;
  completeBossFightAttempt: (
    attempt: BossFightAttempt,
    unlockTopicIds?: UUID[]
  ) => void;
  applyGameSnapshot: (snapshot: GamePersistenceSnapshot) => void;
  resetGameState: () => void;
}

export const useGameStore = create<GameStoreState>()((set, get) => ({
  xpEventsById: {},
  bossFightAttemptsById: {},
  isHydrated: false,
  hydrateGameState: async () => {
    try {
      const snapshot = await loadGameSnapshot();
      if (snapshot) {
        set({ ...snapshot, isHydrated: true });
        return;
      }
    } catch {
      // Keep the app usable if IndexedDB is temporarily unavailable.
    }
    set({ isHydrated: true });
  },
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
      persistGameSnapshot(get());
    }
  },
  applyGameSnapshot: (snapshot) => {
    set({
      xpEventsById: snapshot.xpEventsById,
      bossFightAttemptsById: snapshot.bossFightAttemptsById
    });
    persistGameSnapshot(get());
  },
  completeBossFightAttempt: (attempt, unlockTopicIds = []) => {
    set((state) => ({
      bossFightAttemptsById: {
        ...state.bossFightAttemptsById,
        [attempt.id]: attempt
      }
    }));
    persistGameSnapshot(get());

    if (attempt.passed) {
      unlockTopicIds.forEach((topicId) =>
        useProgressStore.getState().unlockTopic(topicId)
      );
    }
  },
  resetGameState: () => {
    set({
      xpEventsById: {},
      bossFightAttemptsById: {},
      isHydrated: true
    });
    persistGameSnapshot(get());
  }
}));
