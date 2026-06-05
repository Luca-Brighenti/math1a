"use client";

import { ArrowLeft, Settings } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { fullCourseSubLessons, fullCourseTopics } from "@/lib/content/courseShellIndex";
import {
  displayRevisionCode,
  studentTopicSummary,
  studentTopicTitle
} from "@/lib/content/displayCopy";
import type { ChapterContentBundle, SubLesson, UUID } from "@/lib/content";
import { nextIncompleteSubLesson } from "@/lib/game/mastery";
import { useGameStore, useProgressStore, useSettingsStore } from "@/lib/state";
import { CourseBrowser } from "./course-browser";
import { CourseLearningWorkspace } from "./course-learning-workspace";
import { TopicSubHubMap } from "./topic-sub-hub-map";
import { XPBar } from "./xp-bar";

type ViewState = "dashboard" | "sub-hub" | "lesson";
type LessonStartTab = "learn" | "examples" | "practice" | "review";

interface ChapterContentState {
  bundle: ChapterContentBundle | null;
  chapterCode: string;
  error: string;
  loading: boolean;
}

const EMPTY_CONTENT: ChapterContentState = {
  bundle: null,
  chapterCode: "",
  error: "",
  loading: false
};

export function AppShell() {
  const [viewState, setViewState] = React.useState<ViewState>("dashboard");
  const [activeChapterCode, setActiveChapterCode] = React.useState("");
  const [activeSubLessonCode, setActiveSubLessonCode] = React.useState("");
  const [lessonStartTab, setLessonStartTab] = React.useState<LessonStartTab>("learn");
  const [chapterContent, setChapterContent] =
    React.useState<ChapterContentState>(EMPTY_CONTENT);
  const hydrateProgress = useProgressStore((state) => state.hydrateProgress);
  const hydrateGameState = useGameStore((state) => state.hydrateGameState);
  const gameHydrated = useGameStore((state) => state.isHydrated);
  const hydrateSettings = useSettingsStore((state) => state.hydrateSettings);
  const settingsHydrated = useSettingsStore((state) => state.isHydrated);
  const motionPreference = useSettingsStore((state) => state.settings.motionPreference);
  const progressHydrated = useProgressStore((state) => state.isHydrated);
  const progress = useProgressStore((state) => state.progress);
  const setSubLessonMastery = useProgressStore((state) => state.setSubLessonMastery);
  const unlockTopic = useProgressStore((state) => state.unlockTopic);

  const activeTopic = fullCourseTopics.find(
    (topic) => topic.code === activeChapterCode
  );
  // Revision has no sub-hub, so leaving a revision lesson returns to the dashboard.
  const exitTarget: ViewState =
    activeTopic?.strand === "revision" ? "dashboard" : "sub-hub";
  const bundle =
    chapterContent.bundle && chapterContent.chapterCode === activeChapterCode
      ? chapterContent.bundle
      : null;
  const subLessons: SubLesson[] = bundle?.subLessons ?? [];
  const activeSubLesson =
    subLessons.find((subLesson) => subLesson.code === activeSubLessonCode) ?? null;
  const lessons = activeSubLesson
    ? (bundle?.lessonBlocks ?? []).filter((lesson) =>
        activeSubLesson.lessonBlockIds.includes(lesson.id)
      )
    : [];
  const examples = activeSubLesson
    ? (bundle?.workedExamples ?? []).filter((example) =>
        activeSubLesson.workedExampleIds.includes(example.id)
      )
    : [];
  const questions = activeSubLesson
    ? (bundle?.questions ?? []).filter((question) =>
        activeSubLesson.questionIds.includes(question.id)
      )
    : [];

  React.useEffect(() => {
    void Promise.all([hydrateSettings(), hydrateProgress(), hydrateGameState()]);
  }, [hydrateGameState, hydrateProgress, hydrateSettings]);

  // Fetches the chapter bundle once when a sector is opened.
  React.useEffect(() => {
    if (!chapterContent.loading || !chapterContent.chapterCode) {
      return;
    }

    let cancelled = false;
    const chapterCode = chapterContent.chapterCode;

    fetchJson<ChapterContentBundle>(
      `/content/chapterBundles/${chapterCode}.json`,
      "Chapter bundle request failed"
    )
      .then((loadedBundle) => {
        if (!cancelled) {
          setChapterContent({
            bundle: loadedBundle,
            chapterCode,
            error: "",
            loading: false
          });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setChapterContent({
            bundle: null,
            chapterCode,
            error: error instanceof Error ? error.message : "Could not load chapter.",
            loading: false
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chapterContent.loading, chapterContent.chapterCode]);

  function loadChapterBundle(chapterCode: string) {
    // Skip the network round-trip only when the same chapter is already
    // successfully cached. A previous *error* is NOT a reason to skip — that
    // bug stranded users on the "Select another chapter" panel when the first
    // load attempt happened while the JSON bundle was being regenerated.
    setChapterContent((current) =>
      current.chapterCode === chapterCode && current.bundle
        ? current
        : { bundle: null, chapterCode, error: "", loading: true }
    );
  }

  function openChapter(topicId: UUID) {
    const topic = fullCourseTopics.find((candidate) => candidate.id === topicId);
    if (!topic) {
      return;
    }

    // The revision strand is a single tab with no sub-hub: its lessons open
    // directly, so resuming a revision chapter jumps to the next gap.
    // R1.9 (Integration by Substitution) is hidden — see the matching filter
    // in course-browser.tsx for the explanation.
    if (topic.strand === "revision") {
      const revisionSubLessons = fullCourseSubLessons.filter(
        (subLesson) =>
          subLesson.chapterCode === topic.code && subLesson.code !== "R1.9"
      );
      const target =
        nextIncompleteSubLesson(revisionSubLessons, progress) ?? revisionSubLessons[0];
      if (target) {
        openRevisionLesson(target.code);
      }
      return;
    }

    setActiveChapterCode(topic.code);
    setActiveSubLessonCode("");
    setViewState("sub-hub");
    loadChapterBundle(topic.code);
  }

  function openSubLesson(subLessonCode: string) {
    setActiveSubLessonCode(subLessonCode);
    setLessonStartTab("learn");
    setViewState("lesson");
  }

  // Revision lessons skip the sub-hub and open straight into the workspace.
  function openRevisionLesson(subLessonCode: string) {
    const chapterCode = subLessonCode.split(".")[0] ?? "";
    setActiveChapterCode(chapterCode);
    setActiveSubLessonCode(subLessonCode);
    setLessonStartTab("learn");
    setViewState("lesson");
    loadChapterBundle(chapterCode);
  }

  function unlockSuccessorTopics(topicId: UUID) {
    fullCourseTopics
      .filter((topic) => topic.prerequisiteTopicIds.includes(topicId))
      .forEach((topic) => unlockTopic(topic.id));
  }

  function rollupFor() {
    return {
      topicId: activeTopic?.id ?? "",
      subLessonIds: subLessons.map((subLesson) => subLesson.id)
    };
  }

  if (!progressHydrated || !settingsHydrated || !gameHydrated) {
    return <LocalDataLoadingPanel />;
  }

  return (
    <div className="min-h-screen app-bg" data-motion={motionPreference}>
      <header className="sticky top-0 z-20 w-full border-b-2 border-rim/10 bg-surface/50 px-4 py-3 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center">
          <div className="inline-flex w-fit items-center overflow-hidden rounded-md border-2 border-rim font-mono text-xs font-black shadow-hard-sm">
            <span className="bg-rim px-2.5 py-1.5 uppercase tracking-wider text-white">
              MATH1A
            </span>
            <span className="border-l-2 border-rim bg-surface px-2.5 py-1.5 font-display text-sm tracking-tight text-rim">
              STUDY_QUEST
            </span>
          </div>
          <XPBar />
          <Button
            aria-label="Settings"
            asChild
            size="icon"
            className="justify-self-end"
            variant="outline"
          >
            <Link href="/settings">
              <Settings className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1400px] px-4 py-6">
        {viewState === "dashboard" ? (
          <CourseBrowser
            onOpenLesson={openChapter}
            onOpenRevisionLesson={openRevisionLesson}
            progress={progress}
            topics={fullCourseTopics}
          />
        ) : null}

        {viewState === "sub-hub" && activeTopic ? (
          <TopicSubHubMap
            chapter={activeTopic}
            error={chapterContent.error}
            loading={chapterContent.loading}
            onBackToDashboard={() => setViewState("dashboard")}
            onInfiltrate={openSubLesson}
            progress={progress}
            subLessons={subLessons}
          />
        ) : null}

        {viewState === "lesson" && activeTopic ? (
          <div className="mx-auto w-full max-w-[920px] space-y-4">
            <section className="rounded-xl border-2 border-rim bg-surface p-6 shadow-hard">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                    {activeTopic.code} · {studentTopicTitle(activeTopic)}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-foreground">
                    {activeSubLesson
                      ? `${displayRevisionCode(activeSubLesson.code)} - ${activeSubLesson.title}`
                      : "Loading sub-lesson…"}
                  </h2>
                  {activeTopic.strand !== "revision" ? (
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-muted">
                      {studentTopicSummary(activeTopic)}
                    </p>
                  ) : null}
                </div>
                <Button
                  className="btn-tactile border-2 border-rim"
                  onClick={() => setViewState(exitTarget)}
                  type="button"
                  variant="outline"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  {activeTopic.strand === "revision" ? "All revision" : "All lessons"}
                </Button>
              </div>
            </section>

            <CourseLearningWorkspace
              activeTopic={activeTopic}
              contentRequested
              error={chapterContent.error}
              examples={examples}
              initialTab={lessonStartTab}
              key={`${activeChapterCode}-${activeSubLessonCode}-${lessonStartTab}`}
              lessons={lessons}
              loading={chapterContent.loading}
              onLessonComplete={() => {
                if (activeSubLesson) {
                  setSubLessonMastery(activeSubLesson.id, 100, rollupFor());
                }
                if (activeTopic) {
                  unlockSuccessorTopics(activeTopic.id);
                }
              }}
              onQuestionAnswered={(_question, correct) => {
                if (correct && activeSubLesson) {
                  setSubLessonMastery(activeSubLesson.id, 75, rollupFor());
                }
              }}
              onQuestCompleteContinue={() => setViewState(exitTarget)}
              onRequestContent={() => undefined}
              questions={questions}
              searchPool={{ topics: fullCourseTopics }}
              widgetChallenges={bundle?.widgetChallenges ?? []}
            />
          </div>
        ) : null}
      </main>
    </div>
  );
}

function LocalDataLoadingPanel() {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <section
        aria-busy="true"
        aria-label="Loading local study data"
        className="w-full max-w-md rounded-lg border border-border bg-white p-4 shadow-sm"
      >
        <p className="font-mono text-xs uppercase tracking-normal text-primary">
          UNSW MATH1A
        </p>
        <h1 className="mt-1 text-xl font-semibold">Study Quest</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Loading your local progress, review cards, XP history, and settings.
        </p>
      </section>
    </div>
  );
}

async function fetchJson<T>(url: string, errorMessage: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${errorMessage}: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
