"use client";

import { ArrowLeft, CheckCircle2, ChevronRight, ListChecks } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import type { SubLesson, Topic, UserProgress } from "@/lib/content";
import { studentTopicTitle } from "@/lib/content/displayCopy";
import { subLessonMastery } from "@/lib/game/mastery";
import { cn } from "@/lib/utils";

interface TopicSubHubMapProps {
  chapter: Topic;
  subLessons: SubLesson[];
  progress: UserProgress;
  loading: boolean;
  error: string;
  onInfiltrate: (subLessonCode: string) => void;
  onBackToDashboard: () => void;
}

export function TopicSubHubMap({
  chapter,
  subLessons,
  progress,
  loading,
  error,
  onInfiltrate,
  onBackToDashboard
}: TopicSubHubMapProps) {
  const ordered = React.useMemo(
    () => [...subLessons].sort((a, b) => a.order - b.order),
    [subLessons]
  );

  return (
    <div className="mx-auto w-full max-w-[920px] space-y-5">
      <Button
        className="btn-tactile border-2 border-rim"
        onClick={onBackToDashboard}
        type="button"
        variant="outline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All sectors
      </Button>

      {/* Tactical sector header bar */}
      <div className="overflow-hidden rounded-xl border-2 border-rim bg-rim shadow-hard">
        <div className="flex items-center gap-2 px-4 py-3">
          <span
            className="size-2 animate-pulse rounded-full bg-accent"
            aria-hidden="true"
          />
          <h2 className="font-mono text-sm font-black uppercase tracking-[0.14em] text-white">
            {`[ Sector ${chapter.code} // ${studentTopicTitle(chapter).toUpperCase()} ]`}
          </h2>
        </div>
        <p className="border-t-2 border-white/15 bg-black/40 px-4 py-2 font-mono text-xs text-white/75">
          {`${ordered.length} sub-sectors // infiltrate each to run its 4-node cycle`}
        </p>
      </div>

      {loading ? (
        <p className="rounded-xl border-2 border-rim bg-surface p-6 text-sm text-ink-muted shadow-hard-sm">
          Loading sector intel…
        </p>
      ) : error ? (
        <p className="rounded-xl border-2 border-review/50 bg-accent-soft/60 p-6 text-sm text-foreground shadow-hard-sm">
          Sector intel could not be loaded: {error}
        </p>
      ) : (
        <ol className="ml-3 space-y-4 border-l-4 border-rim pl-6">
          {ordered.map((subLesson) => {
            const mastery = subLessonMastery(subLesson.id, progress);
            const cleared = mastery >= 100;
            return (
              <li className="relative" key={subLesson.id}>
                {/* node marker sitting on the vertical spine */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[2.05rem] top-5 size-4 rotate-45 border-2 border-rim",
                    cleared ? "bg-success" : mastery > 0 ? "bg-accent" : "bg-surface"
                  )}
                />
                <div
                  className={cn(
                    "rounded-xl border-2 border-rim bg-surface p-4 shadow-hard-sm",
                    cleared && "border-success"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md border-2 border-rim bg-accent px-2 py-0.5 font-mono text-xs font-bold text-rim">
                      {subLesson.code}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-rim/30 bg-surface-soft px-2 py-0.5 font-mono text-[0.66rem] font-semibold text-ink-muted">
                      <ListChecks className="size-3" aria-hidden="true" />
                      {subLesson.quickCheckCount} quick-checks
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-snug text-foreground">
                    {subLesson.title}
                  </h3>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full border-2 border-rim bg-surface-alt">
                    <div
                      className={cn("h-full", cleared ? "bg-success" : "bg-primary")}
                      style={{ width: `${Math.max(mastery, 4)}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-muted">
                      {cleared ? (
                        <CheckCircle2
                          className="size-3.5 text-success"
                          aria-hidden="true"
                        />
                      ) : null}
                      {Math.round(mastery)}% CHARGED
                    </span>
                    <Button
                      aria-label={`Infiltrate sub-sector ${subLesson.code}`}
                      className="btn-tactile border-2 border-rim bg-primary text-white hover:bg-primary"
                      onClick={() => onInfiltrate(subLesson.code)}
                      type="button"
                    >
                      Infiltrate sub-sector
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
