"use client";

import { CheckCircle2, Flame, Sparkles, Swords, Trophy, Zap } from "lucide-react";
import * as React from "react";
import type { CourseStrand, SubLesson, Topic, UserProgress, UUID } from "@/lib/content";
import { fullCourseSubLessons } from "@/lib/content/courseShellIndex";
import {
  displayRevisionCode,
  studentFacingText,
  studentTopicSummary,
  studentTopicTitle
} from "@/lib/content/displayCopy";
import { chapterMastery, subLessonMastery } from "@/lib/game/mastery";
import { getLevelProgress } from "@/lib/game/xp";
import { cn } from "@/lib/utils";

const STRAND_ORDER: CourseStrand[] = ["revision", "algebra", "calculus"];

const STRAND_QUEST: Record<CourseStrand, string> = {
  revision: "the Foundation Vault",
  algebra: "the Algebra Bastion",
  calculus: "the Gates of Calculus"
};

const STRAND_TABS: { id: CourseStrand; label: string }[] = [
  { id: "revision", label: "Revision" },
  { id: "algebra", label: "Algebra" },
  { id: "calculus", label: "Calculus" }
];

type LessonStatus = "ready" | "in-progress" | "mastered";

interface CourseBrowserProps {
  topics: Topic[];
  progress: UserProgress;
  onOpenLesson: (topicId: UUID) => void;
  onOpenRevisionLesson: (subLessonCode: string) => void;
}

// A chapter card shows the aggregate charge of all its sub-lessons combined.
function masteryOf(topic: Topic, progress: UserProgress) {
  if (progress.masteredTopicIds.includes(topic.id)) {
    return 100;
  }
  return chapterMastery(
    fullCourseSubLessons.filter((subLesson) => subLesson.chapterCode === topic.code),
    progress
  );
}

export function CourseBrowser({
  topics,
  progress,
  onOpenLesson,
  onOpenRevisionLesson
}: CourseBrowserProps) {
  const [strand, setStrand] = React.useState<CourseStrand>("revision");
  const activeTab = STRAND_TABS.find((tab) => tab.id === strand) ?? STRAND_TABS[0]!;
  // Revision is a single flat tab: its sub-lessons are listed directly as cards.
  // R1.9 (Integration by Substitution) is intentionally hidden here — the same
  // material is covered in the calculus track, so showing it twice would be
  // redundant. The underlying lesson data is still generated; it just doesn't
  // surface in the revision dashboard.
  const revisionSubLessons = React.useMemo(
    () =>
      [...fullCourseSubLessons]
        .filter(
          (subLesson) =>
            subLesson.chapterCode === "R1" && subLesson.code !== "R1.9"
        )
        .sort((a, b) => a.order - b.order),
    []
  );

  const orderedTopics = React.useMemo(
    () =>
      [...topics].sort(
        (a, b) =>
          STRAND_ORDER.indexOf(a.strand) - STRAND_ORDER.indexOf(b.strand) ||
          a.order - b.order
      ),
    [topics]
  );
  const lessons = React.useMemo(
    () =>
      topics
        .filter((topic) => topic.strand === strand)
        .sort((a, b) => a.order - b.order),
    [strand, topics]
  );
  const masteredCount = orderedTopics.filter(
    (topic) => masteryOf(topic, progress) >= 100
  ).length;
  const resumeTopic =
    orderedTopics.find((topic) => masteryOf(topic, progress) < 100) ?? orderedTopics[0];

  return (
    <div className="space-y-8">
      <CourseHero
        masteredCount={masteredCount}
        onResume={() => {
          if (resumeTopic) {
            setStrand(resumeTopic.strand);
            onOpenLesson(resumeTopic.id);
          }
        }}
        progress={progress}
        resumeTopic={resumeTopic}
        totalCount={orderedTopics.length}
      />

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl text-foreground">Course Map</h2>
          <p className="text-sm text-ink-muted">
            {strand === "revision" ? revisionSubLessons.length : lessons.length}{" "}
            {(strand === "revision" ? revisionSubLessons.length : lessons.length) === 1
              ? "lesson"
              : "lessons"}{" "}
            in {activeTab.label}
          </p>
        </div>

        <div
          aria-label="Course strands"
          className="inline-flex flex-wrap gap-1 rounded-full border-2 border-rim bg-surface p-1 shadow-hard-sm"
          role="tablist"
        >
          {STRAND_TABS.map((tab) => {
            const selected = tab.id === strand;
            return (
              <button
                aria-selected={selected}
                className={cn(
                  "min-h-10 rounded-full px-5 py-2 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "text-ink-muted hover:bg-surface-alt hover:text-foreground"
                )}
                key={tab.id}
                onClick={() => setStrand(tab.id)}
                role="tab"
                type="button"
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          aria-label={`${activeTab.label} lessons`}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          role="tabpanel"
        >
          {strand === "revision"
            ? revisionSubLessons.map((subLesson) => (
                <RevisionLessonCard
                  key={subLesson.id}
                  onOpen={() => onOpenRevisionLesson(subLesson.code)}
                  progress={progress}
                  subLesson={subLesson}
                />
              ))
            : lessons.map((topic) => (
                <LessonCard
                  key={topic.id}
                  onOpen={() => onOpenLesson(topic.id)}
                  progress={progress}
                  topic={topic}
                />
              ))}
        </div>
      </section>
    </div>
  );
}

function CourseHero({
  masteredCount,
  onResume,
  progress,
  resumeTopic,
  totalCount
}: {
  masteredCount: number;
  onResume: () => void;
  progress: UserProgress;
  resumeTopic: Topic | undefined;
  totalCount: number;
}) {
  const level = getLevelProgress(progress.totalXp);
  const xpPercent =
    level.xpForNextLevel > 0
      ? Math.min(100, Math.round((level.xpIntoLevel / level.xpForNextLevel) * 100))
      : 100;

  return (
    <section className="tex-grid overflow-hidden rounded-xl border-2 border-rim bg-rim text-white shadow-hard">
      <div className="flex flex-col gap-4 p-4 md:flex-row md:items-stretch md:gap-5 md:p-5">
        {/* Primary Campaign Objective — text sits directly on the dark module face */}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-mono text-[0.66rem] font-bold uppercase tracking-[0.2em] text-accent">
            <span className="size-2 animate-pulse rounded-full bg-accent" />
            Primary Campaign Objective
          </p>
          <h1 className="mt-2 font-display text-lg leading-snug text-white md:text-xl">
            {resumeTopic ? (
              <>
                Current Objective:{" "}
                <span className="text-accent">
                  Breach {STRAND_QUEST[resumeTopic.strand]}
                </span>
              </>
            ) : (
              "All objectives cleared, commander."
            )}
          </h1>
          {resumeTopic ? (
            <p className="mt-1.5 font-mono text-xs text-white/70">
              <span className="rounded border border-white/25 bg-white/10 px-1.5 py-0.5 font-semibold text-white">
                {resumeTopic.code}
              </span>{" "}
              {studentTopicTitle(resumeTopic)}
            </p>
          ) : null}
        </div>

        {/* Engage CTA — tactile, hard-edged */}
        {resumeTopic ? (
          <button
            className="btn-tactile flex shrink-0 items-center justify-center gap-2 rounded-lg border-2 border-rim bg-accent px-6 py-3 font-display text-base font-bold text-rim md:w-44"
            onClick={onResume}
            type="button"
          >
            <Swords className="size-5" aria-hidden="true" />
            {masteredCount > 0 ? "Resume" : "Engage"}
          </button>
        ) : null}
      </div>

      {/* Thin HUD readout strip — replaces the four stat boxes */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t-2 border-white/15 bg-black/40 px-4 py-2 font-mono text-xs text-white/80 md:px-5">
        <span className="flex items-center gap-1.5">
          <Trophy className="size-3.5 text-accent" aria-hidden="true" />
          LVL {level.level}
        </span>
        <span className="flex items-center gap-2">
          XP
          <span className="h-2 w-24 overflow-hidden rounded-full border border-white/20 bg-black/30">
            <span
              className="block h-full bg-accent"
              style={{ width: `${xpPercent}%` }}
            />
          </span>
          <span className="text-white/60">
            {level.xpIntoLevel}/{level.xpForNextLevel}
          </span>
        </span>
        <span className="flex items-center gap-1.5">
          <Flame className="size-3.5 text-review" aria-hidden="true" />
          {progress.currentStreakDays}d streak
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="size-3.5 text-success" aria-hidden="true" />
          {masteredCount}/{totalCount} cleared
        </span>
      </div>
    </section>
  );
}

function LessonCard({
  onOpen,
  progress,
  topic
}: {
  onOpen: () => void;
  progress: UserProgress;
  topic: Topic;
}) {
  const mastery = masteryOf(topic, progress);
  const status: LessonStatus =
    mastery >= 100 ? "mastered" : mastery > 0 ? "in-progress" : "ready";
  const title = studentTopicTitle(topic);
  const summary = studentTopicSummary(topic);

  return (
    <button
      aria-label={`Open ${topic.code} sector: ${title}`}
      className={cn(
        "btn-tactile group relative flex flex-col gap-3 overflow-hidden rounded-lg border-2 border-rim bg-surface p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        status === "ready" && "quest-ready",
        status === "mastered" && "border-success"
      )}
      onClick={onOpen}
      type="button"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-md border-2 border-rim bg-accent px-2 py-0.5 font-mono text-xs font-bold text-rim">
          {topic.code}
        </span>
        <StatusBadge status={status} />
      </div>
      <div>
        <h3 className="font-display text-lg leading-snug text-foreground">{title}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-ink-muted">{summary}</p>
      </div>
      <div className="mt-auto pt-2">
        <div className="h-2.5 overflow-hidden rounded-full border-2 border-rim bg-surface-alt">
          <div
            className={cn(
              "h-full",
              status === "mastered" ? "bg-success" : "bg-primary"
            )}
            style={{ width: `${Math.max(mastery, 4)}%` }}
          />
        </div>
        <p className="mt-2 flex items-center justify-between font-mono text-xs">
          <span className="text-ink-muted">{Math.round(mastery)}% CHARGED</span>
          <span className="font-bold uppercase tracking-wide text-primary">
            {status === "ready"
              ? "Engage ▸"
              : status === "mastered"
                ? "Replay ▸"
                : "Continue ▸"}
          </span>
        </p>
      </div>
      {status === "in-progress" ? (
        <span
          aria-hidden="true"
          className="neon-line-success absolute inset-x-0 bottom-0 h-1"
        />
      ) : null}
    </button>
  );
}

function RevisionLessonCard({
  onOpen,
  progress,
  subLesson
}: {
  onOpen: () => void;
  progress: UserProgress;
  subLesson: SubLesson;
}) {
  const mastery = subLessonMastery(subLesson.id, progress);
  const status: LessonStatus =
    mastery >= 100 ? "mastered" : mastery > 0 ? "in-progress" : "ready";

  const displayCode = displayRevisionCode(subLesson.code);
  const summary =
    subLesson.summary && subLesson.summary.trim().length > 0
      ? studentFacingText(subLesson.summary)
      : `${subLesson.quickCheckCount} quick-checks`;

  return (
    <button
      aria-label={`Open revision lesson ${displayCode}: ${subLesson.title}`}
      className={cn(
        "btn-tactile group relative flex flex-col gap-3 overflow-hidden rounded-lg border-2 border-rim bg-surface p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        status === "ready" && "quest-ready",
        status === "mastered" && "border-success"
      )}
      onClick={onOpen}
      type="button"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-md border-2 border-rim bg-accent px-2 py-0.5 font-mono text-xs font-bold text-rim">
          {displayCode}
        </span>
        <StatusBadge status={status} />
      </div>
      <div>
        <h3 className="font-display text-lg leading-snug text-foreground">
          {subLesson.title}
        </h3>
        <p className="mt-1 line-clamp-3 text-sm leading-5 text-ink-muted">{summary}</p>
      </div>
      <div className="mt-auto pt-2">
        <div className="h-2.5 overflow-hidden rounded-full border-2 border-rim bg-surface-alt">
          <div
            className={cn(
              "h-full",
              status === "mastered" ? "bg-success" : "bg-primary"
            )}
            style={{ width: `${Math.max(mastery, 4)}%` }}
          />
        </div>
        <p className="mt-2 flex items-center justify-between font-mono text-xs">
          <span className="text-ink-muted">{Math.round(mastery)}% CHARGED</span>
          <span className="font-bold uppercase tracking-wide text-primary">
            {status === "ready"
              ? "Engage ▸"
              : status === "mastered"
                ? "Replay ▸"
                : "Continue ▸"}
          </span>
        </p>
      </div>
      {status === "in-progress" ? (
        <span
          aria-hidden="true"
          className="neon-line-success absolute inset-x-0 bottom-0 h-1"
        />
      ) : null}
    </button>
  );
}

function StatusBadge({ status }: { status: LessonStatus }) {
  const meta = {
    ready: { label: "READY", icon: Zap, tone: "bg-accent text-rim" },
    "in-progress": {
      label: "ACTIVE",
      icon: Sparkles,
      tone: "bg-primary text-white"
    },
    mastered: {
      label: "CLEARED",
      icon: CheckCircle2,
      tone: "bg-success text-white"
    }
  }[status];
  const Icon = meta.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border-2 border-rim px-1.5 py-0.5 font-mono text-[0.62rem] font-bold uppercase tracking-wider",
        meta.tone
      )}
    >
      <Icon className="size-3 shrink-0" aria-hidden="true" />
      {meta.label}
    </span>
  );
}
