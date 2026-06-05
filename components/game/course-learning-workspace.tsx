"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  Target,
  Trophy
} from "lucide-react";
import * as React from "react";
import { MathBlock, MathText } from "@/components/math";
import { Button } from "@/components/ui/button";
import { CourseWidgetRenderer } from "@/components/widgets/course-widget-registry";
import { QuestionRunner } from "@/components/widgets/question-runner";
import type {
  LessonBlock,
  Question,
  Topic,
  WidgetChallenge,
  WorkedExample
} from "@/lib/content";
import { studentTopicTitle } from "@/lib/content/displayCopy";
import {
  AFTER_HINT_XP_MULTIPLIER,
  AFTER_SOLUTION_XP,
  FIRST_TRY_XP_MULTIPLIER
} from "@/lib/game/xp";
import { launchConfetti, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type LessonTab = "learn" | "examples" | "practice" | "review";

interface CourseLearningWorkspaceProps {
  activeTopic: Topic;
  contentRequested: boolean;
  error: string;
  examples: WorkedExample[];
  initialTab?: LessonTab;
  lessons: LessonBlock[];
  loading: boolean;
  onLessonComplete?: () => void;
  onQuestionAnswered?: (question: Question, correct: boolean) => void;
  onQuestCompleteContinue?: () => void;
  onRequestContent: () => void;
  questions: Question[];
  searchPool: {
    topics: Topic[];
  };
  widgetChallenges: WidgetChallenge[];
}

type LessonFlowStep = "idea" | "visual" | "example" | "check";
interface LessonFlowStepDef {
  id: LessonFlowStep;
  label: string;
}

const BASE_LESSON_FLOW_STEPS: LessonFlowStepDef[] = [
  { id: "idea", label: "The Big Idea" },
  { id: "visual", label: "The Visual Sandbox" },
  { id: "example", label: "Interactive Walkthrough" },
  { id: "check", label: "Quick Check" }
];

export function CourseLearningWorkspace({
  activeTopic,
  contentRequested,
  error,
  examples,
  initialTab = "learn",
  lessons,
  loading,
  onLessonComplete,
  onQuestionAnswered,
  onQuestCompleteContinue,
  onRequestContent,
  questions,
  searchPool,
  widgetChallenges
}: CourseLearningWorkspaceProps) {
  const activeLesson = lessons[0] ?? null;
  const flowSteps = BASE_LESSON_FLOW_STEPS;
  const [stepIndex, setStepIndex] = React.useState(() =>
    initialLessonStepIndex(initialTab, flowSteps)
  );
  const [quickCheckAnswered, setQuickCheckAnswered] = React.useState(false);
  const [checkIndex, setCheckIndex] = React.useState(0);
  const [lessonComplete, setLessonComplete] = React.useState(false);
  // Track which Quick Check questions have been answered correctly. The lesson
  // can only be finished once every question is cleared (see goToNextStep).
  const [correctQuestionIds, setCorrectQuestionIds] = React.useState<Set<string>>(
    () => new Set<string>()
  );
  const currentStep = flowSteps[stepIndex] ?? flowSteps[0]!;
  const activeExample = examples[0] ?? null;
  const safeCheckIndex = checkIndex < questions.length ? checkIndex : 0;
  const activeQuestion = questions[safeCheckIndex] ?? null;
  // The completion gate: a lesson with no Quick Check questions stays
  // completable; otherwise every question must be cleared.
  const clearedCheckCount = questions.reduce(
    (count, question) => (correctQuestionIds.has(question.id) ? count + 1 : count),
    0
  );
  const allQuickChecksCleared =
    questions.length === 0 || clearedCheckCount === questions.length;
  const finishBlocked =
    currentStep.id === "check" && !allQuickChecksCleared;
  const visualWidgetKey = pickVisualWidgetKey(lessons, widgetChallenges);
  const visualChallenge =
    widgetChallenges.find((challenge) => challenge.widgetKey === visualWidgetKey) ??
    widgetChallenges[0] ??
    null;

  function goToPreviousStep() {
    setLessonComplete(false);
    setStepIndex((current) => Math.max(0, current - 1));
  }

  function goToNextStep() {
    if (stepIndex < flowSteps.length - 1) {
      setStepIndex((current) => current + 1);
      return;
    }

    // Bug B gate: the final step is the Quick Check. The lesson is only marked
    // complete (mastery -> 100, card -> CLEARED) once every question has been
    // answered correctly, so practice can never be skipped.
    if (!allQuickChecksCleared) {
      return;
    }

    setLessonComplete(true);
    onLessonComplete?.();
  }

  return (
    <section
      aria-labelledby="lesson-flow-heading"
      className="mx-auto w-full max-w-[920px] rounded-xl border-2 border-rim bg-surface p-6 shadow-hard md:p-8"
    >
      {loading ? <LoadingPanel /> : null}
      {!contentRequested ? (
        <ContentLoadPrompt onRequestContent={onRequestContent} />
      ) : null}
      {contentRequested && !loading && error ? <ErrorPanel message={error} /> : null}
      {contentRequested && !loading && !error && lessonComplete ? (
        <LessonCompletePanel
          activeTopic={activeTopic}
          nextTopic={nextTopicAfter(activeTopic, searchPool.topics)}
          onContinue={onQuestCompleteContinue}
        />
      ) : null}
      {contentRequested && !loading && !error && !lessonComplete ? (
        <div className="min-w-0">
          <LessonStepHeader
            currentStep={currentStep}
            flowSteps={flowSteps}
            stepIndex={stepIndex}
          />

          <div className="mt-8 min-h-[420px]" role="region" aria-live="polite">
            {currentStep.id === "idea" ? (
              <BigIdeaStep activeLesson={activeLesson} activeTopic={activeTopic} />
            ) : null}
            {currentStep.id === "visual" ? (
              <VisualStep
                directive={activeLesson?.visualDirective}
                visualChallenge={visualChallenge}
                widgetKey={visualWidgetKey}
              />
            ) : null}
            {currentStep.id === "example" ? (
              <WorkedExampleStep example={activeExample} />
            ) : null}
            {currentStep.id === "check" ? (
              <QuickCheckStep
                clearedCount={clearedCheckCount}
                isQuestionCleared={
                  activeQuestion ? correctQuestionIds.has(activeQuestion.id) : false
                }
                onAnswered={(correct) => {
                  if (activeQuestion) {
                    setQuickCheckAnswered(correct);
                    if (correct) {
                      setCorrectQuestionIds((current) => {
                        if (current.has(activeQuestion.id)) {
                          return current;
                        }
                        const next = new Set(current);
                        next.add(activeQuestion.id);
                        return next;
                      });
                    }
                    onQuestionAnswered?.(activeQuestion, correct);
                  }
                }}
                onSelectQuestion={(nextIndex) => {
                  setQuickCheckAnswered(false);
                  setCheckIndex(nextIndex);
                }}
                question={activeQuestion}
                questionIndex={safeCheckIndex}
                questionTotal={questions.length}
                quickCheckAnswered={quickCheckAnswered}
              />
            ) : null}
          </div>

          <div className="mt-8 space-y-3">
            {finishBlocked ? (
              <p
                aria-live="polite"
                className="rounded-xl border-2 border-review/40 bg-review/10 px-4 py-3 text-sm font-medium text-foreground"
              >
                <Lock className="mr-2 inline size-4 -translate-y-0.5" aria-hidden="true" />
                Clear every Quick Check to finish — {clearedCheckCount}/{questions.length}{" "}
                correct so far. Answer the remaining{" "}
                {questions.length - clearedCheckCount === 1
                  ? "question"
                  : "questions"}{" "}
                correctly to bank this lesson.
              </p>
            ) : null}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                className="btn-tactile border-2 border-rim"
                disabled={stepIndex === 0}
                onClick={goToPreviousStep}
                type="button"
                variant="outline"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </Button>
              <Button
                aria-disabled={finishBlocked}
                className="btn-tactile w-full border-2 border-rim bg-primary px-7 py-3 text-base text-white hover:bg-primary sm:w-auto"
                disabled={finishBlocked}
                onClick={goToNextStep}
                type="button"
              >
                {stepIndex === flowSteps.length - 1 ? "Finish Steps" : "Next"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function LessonStepHeader({
  currentStep,
  flowSteps,
  stepIndex
}: {
  currentStep: LessonFlowStepDef;
  flowSteps: LessonFlowStepDef[];
  stepIndex: number;
}) {
  const totalSteps = flowSteps.length;
  return (
    <header>
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
        ▸ Step {stepIndex + 1} of {totalSteps} — {currentStep.label}
      </p>
      <h2
        className="mt-2 font-display text-2xl text-foreground"
        id="lesson-flow-heading"
      >
        {currentStep.label}
      </h2>

      {/* Retro checkpoint mini-map */}
      <ol className="mt-5 flex items-center" aria-hidden="true">
        {flowSteps.map((step, index) => {
          const done = index < stepIndex;
          const current = index === stepIndex;
          return (
            <React.Fragment key={step.id}>
              {index > 0 ? (
                <span
                  className={cn(
                    "h-1.5 flex-1",
                    index <= stepIndex ? "bg-success" : "bg-surface-alt"
                  )}
                />
              ) : null}
              <span className="relative grid size-9 shrink-0 place-items-center">
                <span
                  className={cn(
                    "size-6 rotate-45 border-2 border-rim transition-colors",
                    done && "bg-success",
                    current && "checkpoint-pulse bg-accent",
                    !done && !current && "bg-rim"
                  )}
                />
                {done ? (
                  <Check
                    className="math1a-check-draw absolute size-3.5 text-white"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={cn(
                      "absolute font-mono text-[0.62rem] font-bold",
                      current ? "text-rim" : "text-white/55"
                    )}
                  >
                    {index + 1}
                  </span>
                )}
              </span>
            </React.Fragment>
          );
        })}
      </ol>
    </header>
  );
}

function BigIdeaStep({
  activeLesson,
  activeTopic
}: {
  activeLesson: LessonBlock | null;
  activeTopic: Topic;
}) {
  const [explainLikeFive, setExplainLikeFive] = React.useState(false);

  if (!activeLesson) {
    return <EmptyPanel label="lesson content" />;
  }

  // The "Explain it like I'm 5" toggle appears on any lesson that carries an
  // eli5Markdown body — Revision originally, now Algebra/Calculus too.
  const hasEli5Explanation =
    typeof activeLesson.eli5Markdown === "string" &&
    activeLesson.eli5Markdown.trim().length > 0;
  const explanationMarkdown =
    hasEli5Explanation && explainLikeFive
      ? activeLesson.eli5Markdown!
      : activeLesson.bodyMarkdown;
  const sections = splitTeachingSections(explanationMarkdown);
  const lessonBody =
    sectionBody(sections, "What this means") || studentTopicTitle(activeTopic);
  const whyItMatters = sectionBody(sections, "Why this matters");
  // Break dense prose into single-sentence "beats" so beginners can scan it.
  const beats = splitIntoBeats(lessonBody);
  const boundaryDiagramIndex =
    activeLesson.inventoryCode === "R1-Q"
      ? beats.findIndex((beat) => beat.includes("These points split the number line"))
      : -1;

  return (
    <article className="space-y-6">
      {hasEli5Explanation ? (
        <div className="flex justify-end">
          <Button
            aria-pressed={explainLikeFive}
            className="btn-tactile border-2 border-rim"
            onClick={() => setExplainLikeFive((current) => !current)}
            type="button"
            variant={explainLikeFive ? "default" : "outline"}
          >
            Explain it like I&apos;m 5
          </Button>
        </div>
      ) : null}
      <div className="rounded-xl border border-rim/30 bg-surface-soft p-6 shadow-hard-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
          {activeTopic.code}
        </p>
        <div className="mt-3 space-y-3">
          {beats.map((beat, index) => (
            <React.Fragment key={`${activeLesson.id}-beat-${index}`}>
              <MathText
                as="div"
                className="text-base leading-7 text-foreground"
                text={beat}
              />
              {index === boundaryDiagramIndex ? <BoundaryPointSketch /> : null}
            </React.Fragment>
          ))}
        </div>
      </div>
      {activeLesson.bodyLatex ? (
        <section className="rounded-xl border-2 border-rim bg-rim p-5 shadow-hard-sm">
          <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.18em] text-accent">
            ▸ Core formula
          </p>
          <MathBlock
            className="mt-2 border-0 bg-transparent text-white"
            latex={activeLesson.bodyLatex}
          />
        </section>
      ) : null}
      {whyItMatters ? (
        <section className="rounded-xl border border-rim/30 bg-white p-5 shadow-hard-sm">
          <h3 className="text-sm font-semibold text-foreground">Why it matters</h3>
          <MathText
            as="div"
            className="mt-2 text-sm leading-7 text-ink-muted"
            text={whyItMatters}
          />
        </section>
      ) : null}
    </article>
  );
}

function BoundaryPointSketch() {
  const intervals = [
    {
      interval: "$(-\\infty,0)$",
      keep: "keep",
      product: "+",
      testValue: "$-1$",
      xMinusOneSign: "-",
      xSign: "-"
    },
    {
      interval: "$(0,1)$",
      keep: "drop",
      product: "-",
      testValue: "$\\tfrac12$",
      xMinusOneSign: "-",
      xSign: "+"
    },
    {
      interval: "$(1,\\infty)$",
      keep: "keep",
      product: "+",
      testValue: "$2$",
      xMinusOneSign: "+",
      xSign: "+"
    }
  ];

  return (
    <section
      aria-labelledby="r1-boundary-sketch-title"
      className="mt-6 border-t border-rim/20 pt-5"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3
            className="text-sm font-semibold text-foreground"
            id="r1-boundary-sketch-title"
          >
            Boundary points split the number line
          </h3>
          <p className="mt-1 text-sm leading-6 text-ink-muted">
            The only possible sign flips happen at the zeros of the factors.
          </p>
        </div>
        <MathText
          className="font-mono text-xs font-semibold text-primary"
          text="$x(x-1)>0$"
        />
      </div>

      <div
        aria-label="Number line split by boundary points x equals 0 and x equals 1 into three intervals."
        className="mt-5 overflow-x-auto pb-2"
      >
        <div className="min-w-[560px]">
          <div className="grid grid-cols-[1fr_42px_1fr_42px_1fr] items-end gap-2 text-center text-xs font-semibold text-ink-muted">
            <MathText className="whitespace-nowrap" text={"$(-\\infty,0)$"} />
            <span />
            <MathText className="whitespace-nowrap" text={"$(0,1)$"} />
            <span />
            <MathText className="whitespace-nowrap" text={"$(1,\\infty)$"} />
          </div>

          <div className="mt-2 grid grid-cols-[1fr_42px_1fr_42px_1fr] items-center gap-2">
            <div className="relative h-2 rounded-full bg-success/70">
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted">
                -∞
              </span>
            </div>
            <BoundaryMarker label="$0$" />
            <div className="h-2 rounded-full bg-review/70" />
            <BoundaryMarker label="$1$" />
            <div className="relative h-2 rounded-full bg-success/70">
              <span className="absolute -right-1 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted">
                ∞
              </span>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-[1fr_42px_1fr_42px_1fr] items-start gap-2 text-center text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
            <span className="text-success">positive</span>
            <span className="text-foreground">zero</span>
            <span className="text-review">negative</span>
            <span className="text-foreground">zero</span>
            <span className="text-success">positive</span>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-rim/20 text-xs uppercase tracking-[0.08em] text-ink-muted">
              <th className="py-2 pr-3 font-semibold">Interval</th>
              <th className="px-3 py-2 font-semibold">Test</th>
              <th className="px-3 py-2 font-semibold">Sign of x</th>
              <th className="px-3 py-2 font-semibold">Sign of x - 1</th>
              <th className="px-3 py-2 font-semibold">Product</th>
              <th className="py-2 pl-3 font-semibold">For &gt; 0</th>
            </tr>
          </thead>
          <tbody>
            {intervals.map((row) => (
              <tr className="border-b border-rim/10 last:border-0" key={row.interval}>
                <td className="py-2 pr-3">
                  <MathText text={row.interval} />
                </td>
                <td className="px-3 py-2">
                  <MathText text={row.testValue} />
                </td>
                <td className="px-3 py-2 font-mono font-bold">{row.xSign}</td>
                <td className="px-3 py-2 font-mono font-bold">
                  {row.xMinusOneSign}
                </td>
                <td
                  className={cn(
                    "px-3 py-2 font-mono font-bold",
                    row.product === "+" ? "text-success" : "text-review"
                  )}
                >
                  {row.product}
                </td>
                <td className="py-2 pl-3 font-semibold">
                  <span
                    className={cn(
                      "rounded-md px-2 py-1",
                      row.keep === "keep"
                        ? "bg-success/10 text-success"
                        : "bg-review/10 text-review"
                    )}
                  >
                    {row.keep}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function BoundaryMarker({ label }: { label: string }) {
  return (
    <span className="grid justify-items-center gap-1">
      <span className="size-5 rounded-full border-2 border-rim bg-accent shadow-hard-sm" />
      <MathText className="text-xs font-bold text-foreground" text={label} />
    </span>
  );
}

// Split a paragraph block into single-sentence beats, keeping any inline or
// display math ($...$ / $$...$$) intact rather than breaking mid-expression.
function splitIntoBeats(text: string): string[] {
  const beats: string[] = [];

  for (const paragraph of text.split(/\n\n+/)) {
    const trimmed = paragraph.trim();
    if (trimmed.length === 0) {
      continue;
    }

    let buffer = "";
    let insideMath = false;
    for (let index = 0; index < trimmed.length; index += 1) {
      const char = trimmed[index]!;
      buffer += char;
      if (char === "$") {
        insideMath = !insideMath;
      }
      const nextChar = trimmed[index + 1] ?? " ";
      const endsSentence = char === "." || char === "!" || char === "?";
      if (endsSentence && !insideMath && /\s/.test(nextChar)) {
        beats.push(buffer.trim());
        buffer = "";
      }
    }
    if (buffer.trim().length > 0) {
      beats.push(buffer.trim());
    }
  }

  return beats.length > 0 ? beats : [text.trim()];
}

function VisualStep({
  directive,
  visualChallenge,
  widgetKey
}: {
  directive?: string;
  visualChallenge: WidgetChallenge | null;
  widgetKey: string;
}) {
  return (
    <div className="space-y-5">
      {directive ? (
        <section className="rounded-2xl border border-rim/30 bg-surface-soft p-5 shadow-hard-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
            How to use this visual
          </p>
          <MathText
            as="div"
            className="mt-2 text-sm leading-7 text-foreground"
            text={directive}
          />
        </section>
      ) : visualChallenge ? (
        <section className="rounded-2xl border border-rim/30 bg-surface-soft p-5 shadow-hard-sm">
          <h3 className="text-sm font-semibold text-foreground">
            <MathText text={visualChallenge.title} />
          </h3>
          <MathText
            as="div"
            className="mt-2 text-sm leading-7 text-ink-muted"
            text={visualChallenge.promptMarkdown}
          />
        </section>
      ) : null}
      <div className="lesson-widget-shell overflow-hidden rounded-2xl border border-rim/30 bg-white p-3 shadow-hard-sm sm:p-4">
        <CourseWidgetRenderer widgetKey={widgetKey} />
      </div>
    </div>
  );
}

function WorkedExampleStep({ example }: { example: WorkedExample | null }) {
  const reducedMotion = useReducedMotion();
  // The walkthrough reveals one mathematical step at a time so students
  // process the intermediate logic instead of skimming the final line.
  const [visibleSteps, setVisibleSteps] = React.useState(1);
  const newestStepRef = React.useRef<HTMLLIElement | null>(null);
  const isFirstRenderRef = React.useRef(true);

  React.useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    newestStepRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "nearest"
    });
  }, [visibleSteps, reducedMotion]);

  if (!example) {
    return <EmptyPanel label="worked example" />;
  }

  const totalSteps = example.stepsMarkdown.length;
  const allRevealed = visibleSteps >= totalSteps;
  const lockedStep = example.stepsMarkdown[visibleSteps];
  const revealsSolution = visibleSteps === totalSteps - 1;

  return (
    <article className="space-y-5">
      <div className="rounded-xl border border-rim/30 bg-surface-soft p-5 shadow-hard-sm">
        <h3 className="text-lg font-semibold text-foreground">
          <MathText text={example.title} />
        </h3>
        <MathText
          as="div"
          className="mt-3 text-sm leading-7 text-ink-muted"
          text={example.promptMarkdown}
        />
      </div>
      <ol className="grid gap-3">
        {example.stepsMarkdown.slice(0, visibleSteps).map((step, index) => (
          <li
            className={cn(
              "rounded-xl border border-rim/30 bg-white p-4 text-sm leading-7 shadow-hard-sm",
              index === visibleSteps - 1 && "math1a-step-unfurl"
            )}
            key={`${example.id}-${index}`}
            ref={index === visibleSteps - 1 ? newestStepRef : undefined}
          >
            <span className="mb-2 inline-flex size-7 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-foreground">
              {index + 1}
            </span>
            <MathText as="div" text={step} />
          </li>
        ))}
      </ol>
      {!allRevealed ? (
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-rim/30 shadow-hard-sm">
            <div
              aria-hidden="true"
              className="select-none bg-white p-4 text-sm leading-7 blur-sm"
            >
              <span className="mb-2 inline-flex size-7 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-foreground">
                {visibleSteps + 1}
              </span>
              <MathText as="div" text={lockedStep ?? ""} />
            </div>
            <div className="absolute inset-0 grid place-items-center bg-rim/75">
              <span className="flex items-center gap-2 font-mono text-[0.66rem] font-bold uppercase tracking-[0.16em] text-white/80">
                <Lock className="size-3.5" aria-hidden="true" />
                Hidden next step
              </span>
            </div>
          </div>
          <Button
            className="btn-tactile w-full border-2 border-rim bg-primary px-7 py-3 text-base text-white hover:bg-primary"
            onClick={() =>
              setVisibleSteps((current) => Math.min(totalSteps, current + 1))
            }
            type="button"
          >
            {revealsSolution ? "Reveal the Solution" : "Reveal Next Step"}
            <ArrowDown className="size-4" aria-hidden="true" />
          </Button>
        </div>
      ) : (
        <p className="math1a-step-unfurl rounded-xl border-2 border-rim bg-surface-soft p-5 text-sm font-medium leading-7 shadow-hard-sm">
          <MathText text={example.conclusionMarkdown} />
        </p>
      )}
    </article>
  );
}

function QuickCheckStep({
  clearedCount,
  isQuestionCleared,
  onAnswered,
  onSelectQuestion,
  question,
  questionIndex,
  questionTotal,
  quickCheckAnswered
}: {
  clearedCount: number;
  isQuestionCleared: boolean;
  onAnswered: (correct: boolean) => void;
  onSelectQuestion: (index: number) => void;
  question: Question | null;
  questionIndex: number;
  questionTotal: number;
  quickCheckAnswered: boolean;
}) {
  if (!question) {
    return <EmptyPanel label="Quick Check" />;
  }

  const hasPrevious = questionIndex > 0;
  const hasNext = questionIndex < questionTotal - 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wide text-ink-muted">
          {isQuestionCleared ? (
            <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
          ) : null}
          {clearedCount}/{questionTotal} cleared
        </p>
      </div>
      {questionTotal > 1 ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wide text-ink-muted">
            ▸ Question {questionIndex + 1} of {questionTotal}
          </p>
          <div className="flex gap-2">
            <Button
              className="btn-tactile border-2 border-rim"
              disabled={!hasPrevious}
              onClick={() => onSelectQuestion(questionIndex - 1)}
              type="button"
              variant="outline"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Previous
            </Button>
            <Button
              className="btn-tactile border-2 border-rim"
              disabled={!hasNext}
              onClick={() => onSelectQuestion(questionIndex + 1)}
              type="button"
              variant="outline"
            >
              Next question
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}
      <XpSupportScale difficulty={question.difficulty} />
      {quickCheckAnswered ? (
        <div className="flex items-start gap-3 rounded-2xl border border-rim/30 bg-success/10 p-4 text-sm leading-7 text-foreground shadow-hard-sm">
          <CheckCircle2
            className="mt-0.5 size-5 shrink-0 text-success"
            aria-hidden="true"
          />
          <p>
            {hasNext
              ? "Nice. Move to the next question, or finish the steps when you are ready."
              : "Nice. This idea is ready to move into review."}
          </p>
        </div>
      ) : null}
      <QuestionRunner
        className="border-0 bg-white p-0 shadow-none"
        key={question.id}
        onAnswered={onAnswered}
        question={question}
        submitVariant="outline"
      />
    </div>
  );
}

function XpSupportScale({ difficulty }: { difficulty: Question["difficulty"] }) {
  // Keep these in lockstep with calculateQuestionBaseXp in lib/game/xp.ts.
  const entries = [
    {
      label: "solved on the first try",
      value: FIRST_TRY_XP_MULTIPLIER * difficulty
    },
    { label: "after using a hint", value: AFTER_HINT_XP_MULTIPLIER * difficulty },
    { label: "after viewing the solution", value: AFTER_SOLUTION_XP }
  ];

  return (
    <section className="rounded-2xl border border-rim/30 bg-surface-soft p-5 shadow-hard-sm">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Target className="size-4 text-review" aria-hidden="true" />
        XP available on this question
      </h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {entries.map((entry) => (
          <div
            className="flex items-center gap-2 rounded-xl border border-rim/30 bg-white px-3 py-2 text-sm shadow-hard-sm"
            key={entry.label}
          >
            <span className="text-accent" aria-hidden="true">
              *
            </span>
            <span className="font-semibold">{entry.value}</span>
            <span className="text-ink-muted">{entry.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function LessonCompletePanel({
  activeTopic,
  nextTopic,
  onContinue
}: {
  activeTopic: Topic;
  nextTopic?: Topic;
  onContinue?: () => void;
}) {
  const reducedMotion = useReducedMotion();

  React.useEffect(() => {
    void launchConfetti({ reducedMotion, variant: "quest" });
  }, [reducedMotion]);

  return (
    <section
      aria-label="Quest Complete"
      aria-modal="false"
      className="math1a-quest-complete-enter rounded-2xl bg-surface-soft p-6 shadow-hero"
      role="dialog"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-ink shadow-card">
          <Trophy className="math1a-trophy-reveal size-6" aria-hidden="true" />
        </span>
        <p className="text-sm font-semibold text-success">Quest Complete!</p>
      </div>
      <h2
        className="mt-4 font-display text-2xl text-foreground"
        id="quest-complete-title"
      >
        {activeTopic.code} {studentTopicTitle(activeTopic)}
      </h2>
      <dl className="mt-5 grid gap-3 text-sm">
        <div className="rounded-2xl border border-rim/30 bg-white p-4 shadow-hard-sm">
          <dt className="font-semibold text-foreground">Reward</dt>
          <dd className="mt-1 text-ink-muted">
            +80 XP · {studentTopicTitle(activeTopic)} badge
          </dd>
        </div>
        <div className="rounded-2xl border border-rim/30 bg-white p-4 shadow-hard-sm">
          <dt className="font-semibold text-foreground">Next quest preview</dt>
          <dd className="mt-1 text-ink-muted">
            {nextTopic
              ? `${nextTopic.code} ${studentTopicTitle(nextTopic)}`
              : "Review mission ready"}
          </dd>
        </div>
      </dl>
      <Button className="mt-6 w-full sm:w-auto" onClick={onContinue} type="button">
        Continue
      </Button>
    </section>
  );
}

function initialLessonStepIndex(initialTab: LessonTab, flowSteps: LessonFlowStepDef[]) {
  // Resolve by step id so tab changes land on the right page regardless of
  // future flow-step edits.
  const targetId: LessonFlowStep = ((): LessonFlowStep => {
    switch (initialTab) {
      case "examples":
        return "example";
      case "practice":
      case "review":
        return "check";
      case "learn":
      default:
        return flowSteps[0]?.id ?? "idea";
    }
  })();
  const index = flowSteps.findIndex((step) => step.id === targetId);
  return index === -1 ? 0 : index;
}

function pickVisualWidgetKey(
  lessons: LessonBlock[],
  widgetChallenges: WidgetChallenge[]
) {
  // Every lesson carries the bespoke, context-matched widget key for its own
  // sub-lesson (revision sims, the per-topic Algebra/Calculus sims, etc.), so it
  // is always the most specific choice. The chapter-level challenge widget is
  // only a fallback for a lesson that somehow has no widget key — previously the
  // chapter challenge was preferred, which made every sub-lesson in a chapter
  // render the identical generic widget.
  const lessonWidgetKey = lessons.find((lesson) => lesson.widgetKey)?.widgetKey;
  return lessonWidgetKey ?? widgetChallenges[0]?.widgetKey ?? "active-recall";
}

function nextTopicAfter(activeTopic: Topic, topics: Topic[]) {
  return topics.find((topic) => topic.prerequisiteTopicIds.includes(activeTopic.id));
}

function sectionBody(sections: TeachingSection[], heading: TeachingSectionHeading) {
  return sections.find((section) => section.heading === heading)?.body ?? "";
}

function LoadingPanel() {
  return (
    <div
      aria-live="polite"
      className="rounded-md border border-border bg-background p-4"
    >
      <div className="h-4 w-40 rounded bg-muted" />
      <div className="mt-3 h-20 rounded bg-muted/70" />
    </div>
  );
}

function ErrorPanel({ message }: { message: string }) {
  return (
    <div
      aria-live="assertive"
      className="rounded-md border border-review/40 bg-accent-soft/70 p-4 text-sm text-foreground"
    >
      <p className="font-semibold">Chapter content could not be loaded.</p>
      <p className="mt-1">{message}</p>
      <p className="mt-2">
        Select another chapter, then return here. If this persists, rebuild the local
        content bundles with <code className="font-mono">npm run generate:content</code>
        .
      </p>
    </div>
  );
}

function ContentLoadPrompt({ onRequestContent }: { onRequestContent: () => void }) {
  return (
    <div className="rounded-md border border-border bg-background p-4 text-sm">
      <p className="font-medium">Open the chapter pack when you are ready.</p>
      <p className="mt-2 leading-6 text-muted-foreground">
        Lessons, worked examples, Quick Checks, visual activities, and review queues
        load locally on demand so the first screen stays fast.
      </p>
      <button
        className="mt-3 min-h-11 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        onClick={onRequestContent}
        type="button"
      >
        Load chapter content
      </button>
    </div>
  );
}

function EmptyPanel({ label }: { label: string }) {
  return (
    <div className="rounded-md border border-border bg-background p-4 text-sm text-muted-foreground">
      No {label} is available for this chapter yet.
    </div>
  );
}

const TEACHING_SECTION_HEADINGS = [
  "What this means",
  "Why this matters",
  "How to use it",
  "Small example to anchor it",
  "Common trap",
  "Before you practise"
] as const;

type TeachingSectionHeading = (typeof TEACHING_SECTION_HEADINGS)[number];

interface TeachingSection {
  body: string;
  heading: TeachingSectionHeading | "";
}

function splitTeachingSections(text: string): TeachingSection[] {
  const headingPattern = new RegExp(
    `(?:^|\\n\\n)(${TEACHING_SECTION_HEADINGS.join("|")}):\\n?`,
    "g"
  );
  const matches = [...text.matchAll(headingPattern)];

  if (matches.length === 0) {
    return [{ body: text.trim(), heading: "" }];
  }

  return matches
    .map((match, index): TeachingSection => {
      const heading = match[1] as TeachingSectionHeading;
      const start = (match.index ?? 0) + match[0].length;
      const end = matches[index + 1]?.index ?? text.length;
      return {
        body: text.slice(start, end).trim(),
        heading
      };
    })
    .filter((section) => section.body.length > 0);
}
