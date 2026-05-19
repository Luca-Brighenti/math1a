"use client";

import { Flame, Trophy } from "lucide-react";
import { getLevelProgress } from "@/lib/game/xp";
import { useProgressStore } from "@/lib/state";

export function XPBar() {
  const progress = useProgressStore((state) => state.progress);
  const levelProgress = getLevelProgress(progress.totalXp);
  const percent =
    levelProgress.xpForNextLevel > 0
      ? Math.min(
          100,
          Math.round((levelProgress.xpIntoLevel / levelProgress.xpForNextLevel) * 100)
        )
      : 100;

  return (
    <div
      className="flex min-w-0 flex-1 flex-col gap-1"
      aria-label="XP and level progress"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="inline-flex items-center gap-2 font-semibold">
          <Trophy className="size-4 text-amber-600" aria-hidden="true" />
          Level {levelProgress.level}
        </span>
        <span className="text-muted-foreground">{progress.totalXp} XP</span>
        <span className="inline-flex items-center gap-2 text-muted-foreground">
          <Flame className="size-4 text-red-600" aria-hidden="true" />
          {progress.currentStreakDays} day streak
        </span>
      </div>
      <div
        aria-label={`${percent}% toward level ${levelProgress.nextLevel}`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percent}
        className="h-3 overflow-hidden rounded-full border border-border bg-background"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
