"use client";

import { CalendarClock, CheckCircle2 } from "lucide-react";
import type { Question, SRSCard, Topic } from "@/lib/content";
import { getDailyWarmupSrsQueue } from "@/lib/srs";

interface DailyReviewRailProps {
  cards: SRSCard[];
  questions: Question[];
  topics: Topic[];
}

export function DailyReviewRail({ cards, questions, topics }: DailyReviewRailProps) {
  const dueCards = getDailyWarmupSrsQueue(
    cards,
    new Date("2026-05-19T00:00:00.000Z"),
    5
  );

  return (
    <aside aria-labelledby="daily-review-title" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 id="daily-review-title" className="text-sm font-semibold">
          Daily Warmup
        </h2>
        <CalendarClock className="size-4 text-primary" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        {dueCards.map((card) => {
          const question = questions.find((item) => item.id === card.questionId);
          const topic = topics.find((item) => item.id === card.topicId);

          return (
            <button
              className="min-h-14 w-full rounded-md border border-border bg-white/80 px-3 py-2 text-left text-sm transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              key={card.id}
              type="button"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-medium">{topic?.title ?? "Review card"}</span>
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {question?.tags[0] ?? "Due now"} · {card.state}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
