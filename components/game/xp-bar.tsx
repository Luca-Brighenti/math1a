"use client";

import { Flame, Trophy } from "lucide-react";
import * as React from "react";
import { getLevelProgress } from "@/lib/game/xp";
import { useReducedMotion } from "@/lib/motion";
import { useProgressStore } from "@/lib/state";
import { cn } from "@/lib/utils";

export function XPBar() {
  const progress = useProgressStore((state) => state.progress);
  const reducedMotion = useReducedMotion();
  const [animatedXp, setAnimatedXp] = React.useState(progress.totalXp);
  const [pulse, setPulse] = React.useState(false);
  const previousXpRef = React.useRef(progress.totalXp);
  const displayedXp = reducedMotion ? progress.totalXp : animatedXp;
  const levelProgress = getLevelProgress(progress.totalXp);
  const percent =
    levelProgress.xpForNextLevel > 0
      ? Math.min(
          100,
          Math.round((levelProgress.xpIntoLevel / levelProgress.xpForNextLevel) * 100)
        )
      : 100;

  React.useEffect(() => {
    const from = previousXpRef.current;
    const to = progress.totalXp;

    if (from === to) {
      if (!reducedMotion) {
        const frame = window.requestAnimationFrame(() => setAnimatedXp(to));
        return () => window.cancelAnimationFrame(frame);
      }
      return;
    }

    previousXpRef.current = to;

    if (reducedMotion) {
      return;
    }

    const startedAt = performance.now();
    let frame = 0;
    let pulseTimer = 0;

    function tick(now: number) {
      const elapsed = Math.min(1, (now - startedAt) / 400);
      const eased = 1 - (1 - elapsed) ** 3;
      setAnimatedXp(Math.round(from + (to - from) * eased));

      if (elapsed < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    }

    frame = window.requestAnimationFrame((now) => {
      setPulse(to > from);
      tick(now);
      pulseTimer = window.setTimeout(() => setPulse(false), 420);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(pulseTimer);
    };
  }, [progress.totalXp, reducedMotion]);

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 rounded-full bg-surface px-4 py-3 shadow-card ring-1 ring-border/70 lg:max-w-md",
        pulse && "math1a-xp-pulse"
      )}
      aria-label="XP and level progress"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
        <span className="inline-flex items-center gap-2 font-semibold text-foreground">
          <Trophy className="size-4 text-accent" aria-hidden="true" />
          Level {levelProgress.level}
        </span>
        <span className="font-semibold text-ink-muted">{displayedXp} XP</span>
        <span className="inline-flex items-center gap-2 text-ink-muted">
          <Flame className="size-4 text-accent" aria-hidden="true" />
          {progress.currentStreakDays} day streak
        </span>
      </div>
      <div
        aria-label={`${percent}% toward level ${levelProgress.nextLevel}`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percent}
        className="h-2.5 overflow-hidden rounded-full bg-surface-alt"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-[400ms] ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
