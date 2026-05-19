"use client";

import { Award, CheckCircle2, Circle } from "lucide-react";
import * as React from "react";
import { achievementCatalog, evaluateAchievements } from "@/lib/game/achievements";
import { useGameStore, useProgressStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";

export function AchievementPanel() {
  const progress = useProgressStore((state) => state.progress);
  const attemptsById = useProgressStore((state) => state.attemptsById);
  const xpEventsById = useGameStore((state) => state.xpEventsById);
  const bossFightAttemptsById = useGameStore((state) => state.bossFightAttemptsById);
  const attempts = React.useMemo(() => Object.values(attemptsById), [attemptsById]);
  const xpEvents = React.useMemo(() => Object.values(xpEventsById), [xpEventsById]);
  const bossFightAttempts = React.useMemo(
    () => Object.values(bossFightAttemptsById),
    [bossFightAttemptsById]
  );
  const achievements = React.useMemo(
    () =>
      evaluateAchievements(
        achievementCatalog,
        { attempts, bossFightAttempts, progress, xpEvents },
        nowIso()
      ),
    [attempts, bossFightAttempts, progress, xpEvents]
  );
  const unlockedCount = achievements.filter(
    (achievement) => achievement.state === "unlocked"
  ).length;

  return (
    <section aria-labelledby="achievement-panel-title" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 id="achievement-panel-title" className="text-sm font-semibold">
          Achievements
        </h2>
        <Award className="size-4 text-primary" aria-hidden="true" />
      </div>
      <p className="text-xs text-muted-foreground">
        {unlockedCount} / {achievements.length} unlocked
      </p>
      <div className="max-h-72 space-y-2 overflow-auto pr-1">
        {achievements.map((achievement) => (
          <div
            className="rounded-md border border-border bg-white/80 px-3 py-2 text-sm"
            key={achievement.id}
          >
            <div className="flex items-start gap-2">
              {achievement.state === "unlocked" ? (
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
              ) : (
                <Circle
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium">{achievement.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {achievement.description}
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${achievement.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
