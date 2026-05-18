"use client";

import { Lock, Route, Sparkles } from "lucide-react";
import type { Topic, UUID } from "@/lib/content";
import { useProgressStore } from "@/lib/state";
import { cn } from "@/lib/utils";

interface SkillTreeProps {
  activeTopicId: UUID;
  onSelectTopic: (topicId: UUID) => void;
  topics: Topic[];
}

export function SkillTree({ activeTopicId, onSelectTopic, topics }: SkillTreeProps) {
  const progress = useProgressStore((state) => state.progress);

  function isUnlocked(topic: Topic) {
    if (topic.prerequisiteTopicIds.length === 0) {
      return true;
    }

    return topic.prerequisiteTopicIds.every((prerequisiteId) => {
      const mastery = progress.topicProgress[prerequisiteId]?.masteryPercent ?? 0;
      return (
        mastery >= topic.masteryUnlockThreshold ||
        progress.masteredTopicIds.includes(prerequisiteId)
      );
    });
  }

  return (
    <nav aria-label="MATH1A skill tree" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Skill Tree</h2>
        <Route className="size-4 text-primary" aria-hidden="true" />
      </div>
      <ol className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
        {topics.map((topic) => {
          const unlocked = isUnlocked(topic);
          const mastery = progress.topicProgress[topic.id]?.masteryPercent ?? 0;
          const active = topic.id === activeTopicId;

          return (
            <li className="min-w-[210px] lg:min-w-0" key={topic.id}>
              <button
                aria-label={`${topic.code} ${topic.title}${unlocked ? "" : " locked"}`}
                aria-pressed={active}
                className={cn(
                  "min-h-16 w-full rounded-md border border-border bg-white/80 px-3 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  active && "border-primary bg-primary/8",
                  !unlocked && "cursor-not-allowed bg-muted/70 text-muted-foreground"
                )}
                disabled={!unlocked}
                onClick={() => onSelectTopic(topic.id)}
                type="button"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-primary">{topic.code}</span>
                  {unlocked ? (
                    <Sparkles className="size-4 text-amber-600" aria-hidden="true" />
                  ) : (
                    <Lock className="size-4" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-1 block text-sm font-semibold">{topic.title}</span>
                <span className="mt-2 block h-2 overflow-hidden rounded-full bg-background">
                  <span
                    className="block h-full rounded-full bg-primary"
                    style={{ width: `${Math.min(100, mastery)}%` }}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
