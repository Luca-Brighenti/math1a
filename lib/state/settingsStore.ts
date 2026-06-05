import { create } from "zustand";
import type { ISODateString, SettingsSnapshot } from "@/lib/content";
import { getMath1ADatabase } from "@/lib/storage";
import { LOCAL_SETTINGS_ID, nowIso, STABLE_INITIAL_TIMESTAMP } from "./defaults";

export type {
  MathInputMode,
  MotionPreference,
  SettingsSnapshot,
  VisualStyle
} from "@/lib/content";

export interface SettingsStoreState {
  settings: SettingsSnapshot;
  isHydrated: boolean;
  hydrateSettings: () => Promise<void>;
  applySettings: (settings: SettingsSnapshot) => void;
  updateSettings: (
    patch: Partial<Omit<SettingsSnapshot, "id" | "createdAt" | "updatedAt">>
  ) => Promise<void>;
  resetSettings: () => Promise<void>;
}

export function createDefaultSettings(
  createdAt: ISODateString = STABLE_INITIAL_TIMESTAMP
): SettingsSnapshot {
  return {
    id: LOCAL_SETTINGS_ID,
    createdAt,
    updatedAt: createdAt,
    visualStyle: "clean-academic-retro",
    mathInputMode: "maple-style",
    motionPreference: "system",
    showMath1141Extensions: true,
    dailyWarmupTargetMinutes: 5,
    soundEnabled: false
  };
}

async function persistSettings(settings: SettingsSnapshot) {
  const db = getMath1ADatabase();
  if (!db) {
    return;
  }

  await db.settings.put(settings);
}

export const useSettingsStore = create<SettingsStoreState>()((set) => ({
  settings: createDefaultSettings(),
  isHydrated: false,
  hydrateSettings: async () => {
    try {
      const db = getMath1ADatabase();
      if (!db) {
        set({ isHydrated: true });
        return;
      }

      const saved = await db.settings.get(LOCAL_SETTINGS_ID);
      if (saved) {
        set({ settings: saved, isHydrated: true });
        return;
      }

      const settings = createDefaultSettings(nowIso());
      await persistSettings(settings);
      set({ settings, isHydrated: true });
    } catch {
      set({ isHydrated: true });
    }
  },
  applySettings: (settings) => set({ settings, isHydrated: true }),
  updateSettings: async (patch) => {
    const now = nowIso();
    let nextSettings: SettingsSnapshot | undefined;

    set((state) => {
      nextSettings = {
        ...state.settings,
        ...patch,
        updatedAt: now
      };
      return { settings: nextSettings };
    });

    if (nextSettings) {
      await persistSettings(nextSettings);
    }
  },
  resetSettings: async () => {
    const settings = createDefaultSettings(nowIso());
    set({ settings, isHydrated: true });
    await persistSettings(settings);
  }
}));
