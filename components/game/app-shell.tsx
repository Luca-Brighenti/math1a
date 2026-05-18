"use client";

import { BookOpen, Brain, Settings } from "lucide-react";
import * as React from "react";
import { Math, MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { InteractiveLab } from "@/components/widgets";
import { QuestionRunner } from "@/components/widgets/question-runner";
import { StepDerivation } from "@/components/widgets/step-derivation";
import {
  derivativeDerivationSteps,
  stage2Questions,
  stage2Topics,
  stage2WarmupCards,
  STAGE2_TOPIC_IDS
} from "@/lib/content/stage2Demo";
import type { UUID } from "@/lib/content";
import { bossFightQuestions } from "@/lib/game";
import { useProgressStore, useSettingsStore } from "@/lib/state";
import { AchievementPanel } from "./achievement-panel";
import { BossFightArena } from "./boss-fight-arena";
import { DailyReviewRail } from "./daily-review-rail";
import { SkillTree } from "./skill-tree";
import { XPBar } from "./xp-bar";

export function AppShell() {
  const [activeTopicId, setActiveTopicId] = React.useState<UUID>(
    STAGE2_TOPIC_IDS.derivatives
  );
  const [activeQuestionIndex, setActiveQuestionIndex] = React.useState(0);
  const hydrateSettings = useSettingsStore((state) => state.hydrateSettings);
  const settings = useSettingsStore((state) => state.settings);
  const setTopicMastery = useProgressStore((state) => state.setTopicMastery);
  const activeQuestion = stage2Questions[activeQuestionIndex] ?? stage2Questions[0];
  const activeTopic =
    stage2Topics.find((topic) => topic.id === activeTopicId) ?? stage2Topics[0];

  React.useEffect(() => {
    void hydrateSettings();
  }, [hydrateSettings]);

  function markDerivationComplete() {
    setTopicMastery(STAGE2_TOPIC_IDS.derivatives, 72);
  }

  if (!activeQuestion || !activeTopic) {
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
        <aside className="min-w-0 rounded-lg border border-border bg-white/72 p-3 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-auto">
          <SkillTree
            activeTopicId={activeTopic.id}
            onSelectTopic={setActiveTopicId}
            topics={stage2Topics}
          />
        </aside>

        <main className="min-w-0 space-y-4">
          <section className="rounded-lg border border-border bg-white/82 p-4 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-normal text-primary">
                  {activeTopic.code}
                </p>
                <h2 className="text-2xl font-semibold">{activeTopic.title}</h2>
                <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
                  {activeTopic.summary}
                </p>
              </div>
              <span className="w-fit rounded-md border border-border bg-background px-2 py-1 font-mono text-xs">
                {settings.mathInputMode}
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-md border border-border bg-background p-3">
                <p className="text-sm font-medium">Core definition</p>
                <MathBlock
                  className="mt-2"
                  latex={String.raw`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}`}
                />
              </div>
              <div className="rounded-md border border-border bg-background p-3">
                <p className="text-sm font-medium">Working target</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Connect the formal limit to a typed LaTeX answer such as{" "}
                  <Math latex="2x" />.
                </p>
              </div>
            </div>
          </section>

          <InteractiveLab />

          <BossFightArena />

          <div className="rounded-lg border border-border bg-white/82 p-3 shadow-sm">
            <div
              className="flex items-center gap-2 overflow-x-auto"
              role="tablist"
              aria-label="Practice questions"
            >
              {stage2Questions.map((question, index) => (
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

          <QuestionRunner
            key={activeQuestion.id}
            onAnswered={(correct) => {
              if (correct) {
                setTopicMastery(activeQuestion.topicId, 75);
              }
            }}
            question={activeQuestion}
          />

          <StepDerivation
            introLatex="f(x)=x^2"
            onComplete={markDerivationComplete}
            steps={derivativeDerivationSteps}
            title="Differentiate from first principles"
          />
        </main>

        <aside className="min-w-0 rounded-lg border border-border bg-white/72 p-3 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-auto">
          <DailyReviewRail
            cards={stage2WarmupCards}
            questions={[...stage2Questions, ...bossFightQuestions]}
            topics={stage2Topics}
          />
          <section className="mt-5 border-t border-border pt-4">
            <AchievementPanel />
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
