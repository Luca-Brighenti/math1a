"use client";

import type { MathInputMode, MotionPreference } from "@/lib/content";
import { useSettingsStore } from "@/lib/state";

const MIN_WARMUP_MINUTES = 3;
const MAX_WARMUP_MINUTES = 20;

const FIELD =
  "min-h-11 w-full rounded-md border-2 border-rim bg-white px-3 text-sm shadow-hard-sm";
const LABEL =
  "font-mono text-[0.66rem] font-bold uppercase tracking-[0.12em] text-ink-muted";

function clampWarmupMinutes(rawValue: string) {
  const parsed = Math.round(Number(rawValue));
  if (!Number.isFinite(parsed)) {
    return MIN_WARMUP_MINUTES;
  }

  return Math.min(MAX_WARMUP_MINUTES, Math.max(MIN_WARMUP_MINUTES, parsed));
}

export function SettingsPanel() {
  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5">
        <span className={LABEL}>Motion</span>
        <select
          className={FIELD}
          onChange={(event) =>
            void updateSettings({
              motionPreference: event.target.value as MotionPreference
            })
          }
          value={settings.motionPreference}
        >
          <option value="system">System default</option>
          <option value="reduced">Reduced</option>
          <option value="full">Full motion</option>
        </select>
      </label>

      <label className="grid gap-1.5">
        <span className={LABEL}>Math input mode</span>
        <select
          className={FIELD}
          onChange={(event) =>
            void updateSettings({
              mathInputMode: event.target.value as MathInputMode
            })
          }
          value={settings.mathInputMode}
        >
          <option value="maple-style">Maple-style typing</option>
          <option value="structured-only">Structured builder only</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </label>

      <label className="grid gap-1.5">
        <span className={LABEL}>Daily warm-up target (minutes)</span>
        <input
          className={FIELD}
          max={MAX_WARMUP_MINUTES}
          min={MIN_WARMUP_MINUTES}
          onChange={(event) =>
            void updateSettings({
              dailyWarmupTargetMinutes: clampWarmupMinutes(event.target.value)
            })
          }
          type="number"
          value={settings.dailyWarmupTargetMinutes}
        />
      </label>

      <div className="grid content-start gap-2">
        <span className={LABEL}>Toggles</span>
        <ToggleRow
          checked={settings.showMath1141Extensions}
          label="MATH1141 extension content"
          onChange={(value) => void updateSettings({ showMath1141Extensions: value })}
        />
        <ToggleRow
          checked={settings.soundEnabled}
          label="Sound effects"
          onChange={(value) => void updateSettings({ soundEnabled: value })}
        />
      </div>
    </div>
  );
}

function ToggleRow({
  checked,
  label,
  onChange
}: {
  checked: boolean;
  label: string;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md border-2 border-rim bg-white px-3 text-sm shadow-hard-sm">
      <span className="font-medium text-foreground">{label}</span>
      <input
        checked={checked}
        className="size-4 accent-primary"
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
    </label>
  );
}
