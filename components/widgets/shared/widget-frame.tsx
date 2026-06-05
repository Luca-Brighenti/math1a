"use client";

import { CheckCircle2, Info, Trophy } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import type { XPEvent } from "@/lib/content";
import { useGameStore } from "@/lib/state";
import { nowIso } from "@/lib/state/defaults";
import { cn } from "@/lib/utils";

interface WidgetFrameProps {
  children: React.ReactNode;
  challenge: string;
  className?: string;
  completed: boolean;
  explain: React.ReactNode;
  onAwardXp?: () => void;
  title: string;
  xp: number;
}

export function WidgetFrame({
  children,
  challenge,
  className,
  completed,
  explain,
  onAwardXp,
  title,
  xp
}: WidgetFrameProps) {
  const [explainOpen, setExplainOpen] = React.useState(true);

  return (
    <section
      aria-labelledby={`${slugify(title)}-title`}
      className={cn(
        "rounded-lg border border-border bg-white/82 p-4 shadow-sm",
        className
      )}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-normal text-primary">
            Interactive lab
          </p>
          <h2 id={`${slugify(title)}-title`} className="text-lg font-semibold">
            {title}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-border bg-background px-2 py-1 font-mono text-xs">
            +{xp} XP
          </span>
          <Button
            aria-expanded={explainOpen}
            aria-label={`Toggle explanation for ${title}`}
            onClick={() => setExplainOpen((value) => !value)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Info className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="mt-4">{children}</div>

      <div className="mt-4 rounded-md border border-border bg-background p-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6">
            <span className="font-semibold">Mini-challenge:</span> {challenge}
          </p>
          <Button disabled={!completed} onClick={onAwardXp} type="button">
            {completed ? (
              <CheckCircle2 className="size-4" aria-hidden="true" />
            ) : (
              <Trophy className="size-4" aria-hidden="true" />
            )}
            {completed ? "Claim XP" : "Incomplete"}
          </Button>
        </div>
      </div>

      {explainOpen ? (
        <div className="mt-4 rounded-md border border-border bg-white px-3 py-3 text-sm leading-6 text-muted-foreground">
          {explain}
        </div>
      ) : null}
    </section>
  );
}

export function useWidgetXp(widgetKey: string, amount: number) {
  const addXPEvent = useGameStore((state) => state.addXPEvent);
  const alreadyPersisted = useGameStore((state) =>
    Object.values(state.xpEventsById).some(
      (event) =>
        event.id === `xp-widget-${widgetKey}` ||
        event.achievementId === `widget-${widgetKey}`
    )
  );
  const [awarded, setAwarded] = React.useState(false);
  const hasAwarded = awarded || alreadyPersisted;

  return {
    awarded: hasAwarded,
    award: React.useCallback(() => {
      if (hasAwarded) {
        return;
      }

      const now = nowIso();
      const event: XPEvent = {
        id: `xp-widget-${widgetKey}`,
        createdAt: now,
        updatedAt: now,
        occurredAt: now,
        reason: "achievement",
        amount,
        baseAmount: amount,
        multiplier: 1,
        achievementId: `widget-${widgetKey}`
      };

      addXPEvent(event);
      setAwarded(true);
    }, [addXPEvent, amount, hasAwarded, widgetKey])
  };
}

export function SliderField({
  label,
  max,
  min,
  onChange,
  step = 0.1,
  value
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step?: number;
  value: number;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="flex items-center justify-between gap-2">
        <span>{label}</span>
        <span className="font-mono text-xs text-muted-foreground">
          {value.toFixed(2)}
        </span>
      </span>
      <input
        aria-label={label}
        className="min-h-11 accent-primary"
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        type="range"
        value={value}
      />
    </label>
  );
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
