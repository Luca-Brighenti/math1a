"use client";

import { BookOpen, Brain, Settings } from "lucide-react";
import * as React from "react";
import { Math } from "@/components/math";
import { Button } from "@/components/ui/button";
import {
  fullCourseBossFightIndex,
  fullCourseTopics
} from "@/lib/content/courseShellIndex";
import { derivativeDerivationSteps } from "@/lib/content/stage2Demo";
import type { ChapterContentBundle, UUID } from "@/lib/content";
import { useProgressStore, useSettingsStore } from "@/lib/state";
import { CourseLearningWorkspace } from "./course-learning-workspace";
import { SkillTree } from "./skill-tree";
import { XPBar } from "./xp-bar";

const AchievementPanel = React.lazy(() =>
  import("./achievement-panel").then((module) => ({
    default: module.AchievementPanel
  }))
);
const BossFightArena = React.lazy(() =>
  import("./boss-fight-arena").then((module) => ({
    default: module.BossFightArena
  }))
);
const DailyReviewRail = React.lazy(() =>
  import("./daily-review-rail").then((module) => ({
    default: module.DailyReviewRail
  }))
);
const InteractiveLab = React.lazy(() =>
  import("@/components/widgets/interactive-lab").then((module) => ({
    default: module.InteractiveLab
  }))
);
const QuestionRunner = React.lazy(() =>
  import("@/components/widgets/question-runner").then((module) => ({
    default: module.QuestionRunner
  }))
);
const StepDerivation = React.lazy(() =>
  import("@/components/widgets/step-derivation").then((module) => ({
    default: module.StepDerivation
  }))
);

const DEFAULT_TOPIC_ID =
  fullCourseTopics.find((topic) => topic.code === "A0")?.id ??
  fullCourseTopics.find((topic) => topic.code === "A1")?.id ??
  fullCourseTopics[0]?.id ??
  "";

interface ChapterContentState {
  bundle: ChapterContentBundle | null;
  chapterCode: string;
  error: string;
  loading: boolean;
}

export function AppShell() {
  const [activeTopicId, setActiveTopicId] = React.useState<UUID>(DEFAULT_TOPIC_ID);
  const [activeQuestionIndex, setActiveQuestionIndex] = React.useState(0);
  const [contentRequested, setContentRequested] = React.useState(false);
  const [chapterContent, setChapterContent] = React.useState<ChapterContentState>({
    bundle: null,
    chapterCode: "",
    error: "",
    loading: false
  });
  const hydrateSettings = useSettingsStore((state) => state.hydrateSettings);
  const settings = useSettingsStore((state) => state.settings);
  const srsCardsById = useProgressStore((state) => state.srsCardsById);
  const setTopicMastery = useProgressStore((state) => state.setTopicMastery);
  const activeTopic =
    fullCourseTopics.find((topic) => topic.id === activeTopicId) ??
    fullCourseTopics[0]!;
  const activeTopicQuestions = chapterContent.bundle?.questions ?? [];
  const activeQuestion =
    activeTopicQuestions[activeQuestionIndex] ?? activeTopicQuestions[0] ?? null;
  const lessons = chapterContent.bundle?.lessonBlocks ?? [];
  const examples = chapterContent.bundle?.workedExamples ?? [];
  const practiceSets = chapterContent.bundle?.practiceSets ?? [];

  React.useEffect(() => {
    void hydrateSettings();
  }, [hydrateSettings]);

  React.useEffect(() => {
    if (!contentRequested || chapterContent.chapterCode !== activeTopic.code) {
      return;
    }

    let cancelled = false;

    fetch(`/content/chapterBundles/${activeTopic.code}.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Chapter bundle request failed: ${response.status}`);
        }

        return response.json() as Promise<ChapterContentBundle>;
      })
      .then((bundle) => {
        if (!cancelled) {
          setChapterContent({
            bundle,
            chapterCode: activeTopic.code,
            error: "",
            loading: false
          });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setChapterContent({
            bundle: null,
            chapterCode: activeTopic.code,
            error: error instanceof Error ? error.message : "Could not load chapter.",
            loading: false
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeTopic.code, chapterContent.chapterCode, contentRequested]);

  function requestChapterContent() {
    setContentRequested(true);
    setChapterContent((current) => {
      if (
        current.chapterCode === activeTopic.code &&
        (current.loading || current.bundle || current.error)
      ) {
        return current;
      }

      return {
        bundle: null,
        chapterCode: activeTopic.code,
        error: "",
        loading: true
      };
    });
  }

  function resetChapterContent(topicId: UUID) {
    setActiveTopicId(topicId);
    setActiveQuestionIndex(0);
    setContentRequested(false);
    setChapterContent({ bundle: null, chapterCode: "", error: "", loading: false });
  }

  function markDerivationComplete() {
    if (activeTopic) {
      setTopicMastery(activeTopic.id, 72);
    }
  }

  if (!activeTopic) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,hsl(var(--accent-soft)),transparent_34rem),hsl(var(--background))]">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-md border border-border bg-white text-primary">
              <Brain className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-normal text-muted-foreground">
                UNSW MATH1A
              </p>
              <h1 className="text-xl font-semibold">Study Quest</h1>
            </div>
          </div>
          <XPBar />
          <Button aria-label="Settings" size="icon" variant="outline">
            <Settings className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </header>

      <div className="mx-auto grid min-w-0 max-w-[1480px] gap-4 px-4 py-4 lg:grid-cols-[260px_minmax(0,1fr)_300px]">
        <aside className="order-2 min-w-0 rounded-lg border border-border bg-white/72 p-3 shadow-sm lg:sticky lg:top-24 lg:order-none lg:max-h-[calc(100vh-7rem)] lg:overflow-auto">
          <SkillTree
            activeTopicId={activeTopic.id}
            onSelectTopic={resetChapterContent}
            topics={fullCourseTopics}
          />
        </aside>

        <main className="order-1 min-w-0 space-y-4 lg:order-none">
          <section className="rounded-lg border border-border bg-white/82 p-4 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-normal text-primary">
                  {activeTopic.code}
                </p>
                <h2 className="text-xl font-semibold md:text-2xl">
                  {activeTopic.code === "A0" ? "Start Here" : activeTopic.title}
                </h2>
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                  Local-first chapter workspace with rendered equations, Maple-style
                  input, offline progress, and exam-style practice.
                </p>
              </div>
              <span className="w-fit rounded-md border border-border bg-background px-2 py-1 font-mono text-xs">
                {settings.mathInputMode}
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-md border border-border bg-background p-3">
                <p className="text-sm font-medium">Current chapter</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Start with the chapter pack, then move through Learn, Examples,
                  Practice, Widget, Boss, and Review.
                </p>
              </div>
              <div className="rounded-md border border-border bg-background p-3">
                <p className="text-sm font-medium">Answer workflow</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Student answers use calculator-style syntax such as sqrt(x), exp(x),
                  &lt;1,2&gt;, and &lt;&lt;1,3&gt;|&lt;1,2&gt;&gt;, then get checked
                  against rendered feedback and worked solutions.
                </p>
              </div>
            </div>
          </section>

          <CourseLearningWorkspace
            activeTopic={activeTopic}
            bossFights={fullCourseBossFightIndex}
            contentRequested={contentRequested}
            error={chapterContent.error}
            examples={examples}
            latexInputExamples={chapterContent.bundle?.latexInputExamples ?? []}
            lessons={lessons}
            loading={chapterContent.loading}
            onSelectQuestionIndex={setActiveQuestionIndex}
            onSelectTopic={resetChapterContent}
            onRequestContent={requestChapterContent}
            practiceSets={practiceSets}
            qualityEntries={chapterContent.bundle?.qualityEntries ?? []}
            questions={activeTopicQuestions}
            searchPool={{
              topics: fullCourseTopics
            }}
            topics={fullCourseTopics}
            widgetChallenges={chapterContent.bundle?.widgetChallenges ?? []}
          />

          <DeferredMount fallback={<SectionSkeleton />}>
            <InteractiveLab />
          </DeferredMount>

          <DeferredMount fallback={<SectionSkeleton />}>
            <BossFightArena />
          </DeferredMount>

          <div className="rounded-lg border border-border bg-white/82 p-3 shadow-sm">
            <div
              className="flex items-center gap-2 overflow-x-auto"
              role="tablist"
              aria-label="Practice questions"
            >
              {activeTopicQuestions.slice(0, 12).map((question, index) => (
                <button
                  aria-selected={index === activeQuestionIndex}
                  className="min-h-11 shrink-0 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground"
                  key={question.id}
                  onClick={() => setActiveQuestionIndex(index)}
                  role="tab"
                  type="button"
                >
                  {question.tags[0] ?? `Question ${index + 1}`}
                </button>
              ))}
            </div>
          </div>

          <DeferredMount fallback={<SectionSkeleton />}>
            {activeQuestion ? (
              <QuestionRunner
                key={activeQuestion.id}
                onAnswered={(correct) => {
                  if (correct) {
                    setTopicMastery(activeQuestion.topicId, 75);
                  }
                }}
                question={activeQuestion}
              />
            ) : (
              <SectionSkeleton />
            )}
          </DeferredMount>

          <DeferredMount fallback={<SectionSkeleton />}>
            <StepDerivation
              introLatex="f(x)=x^2"
              onComplete={markDerivationComplete}
              steps={derivativeDerivationSteps}
              title="Differentiate from first principles"
            />
          </DeferredMount>
        </main>

        <aside className="order-3 min-w-0 rounded-lg border border-border bg-white/72 p-3 shadow-sm lg:sticky lg:top-24 lg:order-none lg:max-h-[calc(100vh-7rem)] lg:overflow-auto">
          <DeferredMount fallback={<RailSkeleton />}>
            <DailyReviewRail
              cards={Object.values(srsCardsById)}
              questions={activeTopicQuestions}
              topics={fullCourseTopics}
            />
          </DeferredMount>
          <section className="mt-5 border-t border-border pt-4">
            <DeferredMount fallback={<RailSkeleton />}>
              <AchievementPanel />
            </DeferredMount>
          </section>
          <section className="mt-5 space-y-3 border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Session Focus</h2>
              <BookOpen className="size-4 text-primary" aria-hidden="true" />
            </div>
            <div className="rounded-md border border-border bg-background p-3 text-sm leading-6 text-muted-foreground">
              Correct first try: <Math latex="10d" /> XP. After hints:{" "}
              <Math latex="5d" /> XP. Solution-revealed attempts stay at 1 XP.
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function SectionSkeleton() {
  return (
    <section className="min-h-[220px] rounded-lg border border-border bg-white/82 p-4 shadow-sm">
      <div className="h-4 w-32 rounded bg-muted" />
      <div className="mt-4 h-24 rounded bg-muted/70" />
    </section>
  );
}

function RailSkeleton() {
  return (
    <div className="rounded-md border border-border bg-background p-3">
      <div className="h-4 w-24 rounded bg-muted" />
      <div className="mt-3 h-16 rounded bg-muted/70" />
    </div>
  );
}

function DeferredMount({
  children,
  fallback
}: {
  children: React.ReactNode;
  fallback: React.ReactNode;
}) {
  const [shouldMount, setShouldMount] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (shouldMount) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const checkVisibility = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (scrollTop <= 20) {
        return;
      }

      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        setShouldMount(true);
      }
    };

    const intervalId = window.setInterval(checkVisibility, 250);
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, [shouldMount]);

  return (
    <div onPointerEnter={() => setShouldMount(true)} ref={ref}>
      {shouldMount ? (
        <React.Suspense fallback={fallback}>{children}</React.Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
