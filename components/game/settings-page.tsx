"use client";

import {
  ArrowLeft,
  HardDrive,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  TriangleAlert
} from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { fullCourseSubLessons, fullCourseTopics } from "@/lib/content/courseShellIndex";
import type { CourseStrand, UserProgress } from "@/lib/content";
import { chapterMastery } from "@/lib/game/mastery";
import { getLevelProgress } from "@/lib/game/xp";
import { useGameStore, useProgressStore, useSettingsStore } from "@/lib/state";
import { cn } from "@/lib/utils";
import { ProfileBackupPanel } from "./profile-backup-panel";
import { SettingsPanel } from "./settings-panel";

export function SettingsPage() {
  const hydrateProgress = useProgressStore((state) => state.hydrateProgress);
  const hydrateGameState = useGameStore((state) => state.hydrateGameState);
  const hydrateSettings = useSettingsStore((state) => state.hydrateSettings);
  const progressHydrated = useProgressStore((state) => state.isHydrated);
  const gameHydrated = useGameStore((state) => state.isHydrated);
  const settingsHydrated = useSettingsStore((state) => state.isHydrated);
  const motionPreference = useSettingsStore((state) => state.settings.motionPreference);
  const progress = useProgressStore((state) => state.progress);

  React.useEffect(() => {
    void Promise.all([hydrateSettings(), hydrateProgress(), hydrateGameState()]);
  }, [hydrateGameState, hydrateProgress, hydrateSettings]);

  const hydrated = progressHydrated && gameHydrated && settingsHydrated;

  return (
    <div className="min-h-screen app-bg" data-motion={motionPreference}>
      <header className="sticky top-0 z-20 w-full border-b-2 border-rim/10 bg-surface/50 px-4 py-3 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[920px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex w-fit items-center overflow-hidden rounded-md border-2 border-rim font-mono text-xs font-black shadow-hard-sm">
              <span className="bg-rim px-2.5 py-1.5 uppercase tracking-wider text-white">
                MATH1A
              </span>
              <span className="border-l-2 border-rim bg-surface px-2.5 py-1.5 font-display text-sm tracking-tight text-rim">
                STUDY_QUEST
              </span>
            </div>
            <h1 className="font-mono text-sm font-bold uppercase tracking-wider text-ink-muted">
              / SETTINGS
            </h1>
          </div>
          <Button asChild className="btn-tactile border-2 border-rim" variant="outline">
            <Link href="/">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to quests
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto grid max-w-[920px] gap-5 px-4 py-6">
        {!hydrated ? (
          <section
            aria-busy="true"
            className="rounded-xl border-2 border-rim bg-surface p-6 text-sm text-ink-muted shadow-hard"
          >
            Loading local settings and progress…
          </section>
        ) : (
          <>
            <SettingsSection
              icon={<SlidersHorizontal className="size-4" aria-hidden="true" />}
              subtitle="Tune how the workspace looks, sounds, and accepts input."
              title="Study Preferences"
            >
              <SettingsPanel />
            </SettingsSection>

            <SettingsSection
              icon={<Trophy className="size-4" aria-hidden="true" />}
              subtitle="A live readout of your campaign progress across every sector."
              title="Your Progress"
            >
              <ProgressOverview progress={progress} />
            </SettingsSection>

            <SettingsSection
              icon={<HardDrive className="size-4" aria-hidden="true" />}
              subtitle="Everything is stored locally. Export a backup or switch student profiles."
              title="Local Data & Profiles"
            >
              <ProfileBackupPanel />
            </SettingsSection>

            <DangerZone />
          </>
        )}
      </main>
    </div>
  );
}

function SettingsSection({
  children,
  icon,
  subtitle,
  title
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  subtitle: string;
  title: string;
}) {
  return (
    <section className="rounded-xl border-2 border-rim bg-surface p-6 shadow-hard">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <h2 className="font-display text-xl text-foreground">{title}</h2>
      </div>
      <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ProgressOverview({ progress }: { progress: UserProgress }) {
  const level = getLevelProgress(progress.totalXp);
  const xpPercent =
    level.xpForNextLevel > 0
      ? Math.min(100, Math.round((level.xpIntoLevel / level.xpForNextLevel) * 100))
      : 100;

  const masteryForChapter = (chapterCode: string) =>
    chapterMastery(
      fullCourseSubLessons.filter((subLesson) => subLesson.chapterCode === chapterCode),
      progress
    );
  const chaptersCleared = fullCourseTopics.filter(
    (topic) => masteryForChapter(topic.code) >= 100
  ).length;

  const strandRows = (
    [
      { id: "revision", label: "Revision" },
      { id: "algebra", label: "Algebra" },
      { id: "calculus", label: "Calculus" }
    ] as { id: CourseStrand; label: string }[]
  ).map((strand) => {
    const strandTopics = fullCourseTopics.filter((topic) => topic.strand === strand.id);
    const mastery =
      strandTopics.length > 0
        ? Math.round(
            strandTopics.reduce(
              (sum, topic) => sum + masteryForChapter(topic.code),
              0
            ) / strandTopics.length
          )
        : 0;
    return { ...strand, mastery };
  });

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="Level" value={level.level} />
        <StatTile label="Total XP" value={progress.totalXp} />
        <StatTile label="Day streak" value={`${progress.currentStreakDays}d`} />
        <StatTile
          label="Questions cleared"
          value={progress.completedQuestionIds.length}
        />
      </div>

      <div className="rounded-md border-2 border-rim bg-rim p-4 text-white shadow-hard-sm">
        <p className="flex items-center justify-between font-mono text-xs text-white/80">
          <span>LVL {level.level} PROGRESS</span>
          <span>
            {level.xpIntoLevel}/{level.xpForNextLevel} XP
          </span>
        </p>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full border border-white/20 bg-black/40">
          <div className="h-full bg-accent" style={{ width: `${xpPercent}%` }} />
        </div>
      </div>

      <div className="space-y-3">
        <p className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
          Sector mastery · {chaptersCleared}/{fullCourseTopics.length} chapters cleared
        </p>
        {strandRows.map((strand) => (
          <div key={strand.id}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-foreground">{strand.label}</span>
              <span className="font-mono text-xs text-ink-muted">
                {strand.mastery}%
              </span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full border-2 border-rim bg-surface-alt">
              <div
                className={cn(
                  "h-full",
                  strand.mastery >= 100 ? "bg-success" : "bg-primary"
                )}
                style={{ width: `${Math.max(strand.mastery, 2)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-md border-2 border-rim bg-white p-3 shadow-hard-sm">
      <p className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl text-foreground">{value}</p>
    </div>
  );
}

function DangerZone() {
  const resetSettings = useSettingsStore((state) => state.resetSettings);
  const resetProgress = useProgressStore((state) => state.resetProgress);
  const resetGameState = useGameStore((state) => state.resetGameState);
  const [armed, setArmed] = React.useState(false);
  const [message, setMessage] = React.useState("");

  function eraseProgress() {
    if (!armed) {
      setArmed(true);
      setMessage(
        "This wipes all local XP, mastery, and streaks. Tap again to confirm."
      );
      return;
    }

    resetProgress();
    resetGameState();
    setArmed(false);
    setMessage("All local progress erased.");
  }

  return (
    <section className="rounded-xl border-2 border-review/60 bg-surface p-6 shadow-hard">
      <div className="flex items-center gap-2 text-review">
        <TriangleAlert className="size-4" aria-hidden="true" />
        <h2 className="font-display text-xl text-foreground">Danger Zone</h2>
      </div>
      <p className="mt-1 text-sm text-ink-muted">
        These actions are immediate and cannot be undone — export a backup first.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button
          className="btn-tactile border-2 border-rim"
          onClick={() => {
            void resetSettings();
            setMessage("Preferences reset to defaults.");
          }}
          type="button"
          variant="outline"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset preferences
        </Button>
        <Button
          className={cn(
            "btn-tactile border-2 border-rim",
            armed ? "bg-review text-white hover:bg-review" : "bg-review/10 text-review"
          )}
          onClick={eraseProgress}
          type="button"
          variant="outline"
        >
          <TriangleAlert className="size-4" aria-hidden="true" />
          {armed ? "Confirm: erase everything" : "Erase all local progress"}
        </Button>
      </div>
      <p aria-live="polite" className="mt-3 min-h-5 text-xs text-ink-muted">
        {message}
      </p>
    </section>
  );
}
