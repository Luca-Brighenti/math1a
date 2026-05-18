import { create } from "zustand";
import type { CourseStrand, ISODateString } from "@/lib/content";
import { nowIso } from "./defaults";

export type VisualStyle = "clean-academic-retro" | "clean-academic" | "minimal";
export type MathInputMode = "latex-with-guidance" | "structured-only" | "hybrid";
export type MotionPreference = "system" | "reduced" | "full";

export interface SettingsSnapshot {
  id: "local-settings";
  updatedAt: ISODateString;
  visualStyle: VisualStyle;
  mathInputMode: MathInputMode;
  motionPreference: MotionPreference;
  showMath1141Extensions: boolean;
  preferredStrand?: CourseStrand;
  dailyWarmupTargetMinutes: number;
  soundEnabled: boolean;
}

export interface SettingsStoreState {
  settings: SettingsSnapshot;
  updateSettings: (patch: Partial<Omit<SettingsSnapshot, "id" | "updatedAt">>) => void;
  resetSettings: () => void;
}

export function createDefaultSettings(updatedAt: ISODateString = nowIso()): SettingsSnapshot {
  return {
    id: "local-settings",
    updatedAt,
    visualStyle: "clean-academic-retro",
    mathInputMode: "latex-with-guidance",
    motionPreference: "system",
    showMath1141Extensions: true,
    dailyWarmupTargetMinutes: 5,
    soundEnabled: false
  };
}

export const useSettingsStore = create<SettingsStoreState>()((set) => ({
  settings: createDefaultSettings(),
  updateSettings: (patch) =>
    set((state) => ({
      settings: {
        ...state.settings,
        ...patch,
        updatedAt: nowIso()
      }
    })),
  resetSettings: () => set({ settings: createDefaultSettings() })
}));
