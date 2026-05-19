"use client";

import {
  BadgeCheck,
  BookOpenCheck,
  Download,
  Keyboard,
  Plus,
  Search,
  Upload,
  UserRound
} from "lucide-react";
import * as React from "react";
import { Math as InlineMath, MathBlock, MathText } from "@/components/math";
import { CourseWidgetRenderer } from "@/components/widgets/course-widget-registry";
import type {
  ContentQualityStatus,
  LatexInputExample,
  LessonBlock,
  PracticeSet,
  Question,
  SRSCard,
  Topic,
  UUID,
  WidgetChallenge,
  WorkedExample
} from "@/lib/content";
import type { BossFightIndexEntry } from "@/lib/content/courseShellIndex";
import type { CourseSearchIndexEntry } from "@/lib/content/courseSearchIndex";
import { buildDailyWarmupPlan } from "@/lib/game/dailyWarmup";
import {
  MAPLE_STYLE_INPUT_DESCRIPTION,
  mathInputToLatexPreview
} from "@/lib/math/plainInput";
import {
  createProgressBackup,
  makeProfileStorageKey,
  nowIso,
  parseProgressBackup,
  useGameStore,
  useProgressStore
} from "@/lib/state";

type LessonTab = "learn" | "examples" | "practice" | "widget" | "boss" | "review";

interface CourseLearningWorkspaceProps {
  activeTopic: Topic;
  bossFights: BossFightIndexEntry[];
  contentRequested: boolean;
  error: string;
  examples: WorkedExample[];
  latexInputExamples: LatexInputExample[];
  lessons: LessonBlock[];
  loading: boolean;
  onSelectQuestionIndex: (index: number) => void;
  onSelectTopic: (topicId: UUID) => void;
  onRequestContent: () => void;
  practiceSets: PracticeSet[];
  qualityEntries: {
    leafKey: string;
    chapterCode: string;
    status: ContentQualityStatus;
    questionIds: UUID[];
    nonMcqCount: number;
    requiredNonMcqCount: number;
  }[];
  questions: Question[];
  searchPool: {
    topics: Topic[];
  };
  topics: Topic[];
  widgetChallenges: WidgetChallenge[];
}

const TABS: { id: LessonTab; label: string }[] = [
  { id: "learn", label: "Learn" },
  { id: "examples", label: "Worked Examples" },
  { id: "practice", label: "Practice" },
  { id: "widget", label: "Widget" },
  { id: "boss", label: "Boss Fight" },
  { id: "review", label: "Review" }
];

export function CourseLearningWorkspace({
  activeTopic,
  bossFights,
  contentRequested,
  error,
  examples,
  latexInputExamples,
  lessons,
  loading,
  onSelectQuestionIndex,
  onSelectTopic,
  onRequestContent,
  practiceSets,
  qualityEntries,
  questions,
  searchPool,
  topics,
  widgetChallenges
}: CourseLearningWorkspaceProps) {
  const [tab, setTab] = React.useState<LessonTab>("learn");
  const [onboardingDismissed, setOnboardingDismissed] = React.useState(() => {
    if (typeof window === "undefined") {
      return true;
    }

    return (
      window.localStorage.getItem("math1a-study-quest:onboarding-complete") === "true"
    );
  });

  function dismissOnboarding() {
    window.localStorage.setItem("math1a-study-quest:onboarding-complete", "true");
    setOnboardingDismissed(true);
  }

  return (
    <section className="rounded-lg border border-border bg-white/82 p-4 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row">
        <div className="min-w-0 flex-1">
          <CourseSearch onSelectTopic={onSelectTopic} searchPool={searchPool} />
          {!onboardingDismissed ? (
            <OnboardingPanel
              latexInputExamples={latexInputExamples}
              onDismiss={dismissOnboarding}
            />
          ) : null}
          <ChapterActionPanel
            activeTopic={activeTopic}
            bossFight={bossFights.find((fight) => fight.topicId === activeTopic.id)}
            lessons={lessons}
            onRequestContent={onRequestContent}
            questions={questions}
            setTab={setTab}
            widgetChallenges={widgetChallenges}
          />
          <div
            aria-label="Lesson sections"
            className="mt-4 flex gap-2 overflow-x-auto"
            role="tablist"
          >
            {TABS.map((item) => (
              <button
                aria-selected={tab === item.id}
                className="min-h-11 shrink-0 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground"
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  onRequestContent();
                }}
                role="tab"
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4" role="tabpanel">
            {loading ? <LoadingPanel /> : null}
            {!contentRequested ? (
              <ContentLoadPrompt onRequestContent={onRequestContent} />
            ) : null}
            {contentRequested && !loading && error ? (
              <ErrorPanel message={error} />
            ) : null}
            {contentRequested && !loading && !error && tab === "learn" ? (
              <LearnPanel lessons={lessons} qualityEntries={qualityEntries} />
            ) : null}
            {contentRequested && !loading && !error && tab === "examples" ? (
              <ExamplesPanel examples={examples} />
            ) : null}
            {contentRequested && !loading && !error && tab === "practice" ? (
              <PracticePanel
                onSelectQuestionIndex={onSelectQuestionIndex}
                practiceSets={practiceSets}
                questions={questions}
              />
            ) : null}
            {contentRequested && !loading && !error && tab === "widget" ? (
              <WidgetPanel key={activeTopic.id} widgetChallenges={widgetChallenges} />
            ) : null}
            {contentRequested && !loading && !error && tab === "boss" ? (
              <BossSummary
                bossFight={bossFights.find((fight) => fight.topicId === activeTopic.id)}
              />
            ) : null}
            {contentRequested && !loading && !error && tab === "review" ? (
              <ReviewPanel
                activeTopic={activeTopic}
                latexInputExamples={latexInputExamples}
                questions={questions}
              />
            ) : null}
          </div>
        </div>

        <div className="w-full shrink-0 space-y-4 xl:w-80">
          <MasteryDashboard topics={topics} />
          <DailyWarmupPanel
            onSelectQuestionIndex={onSelectQuestionIndex}
            questions={questions}
          />
          <ProfileBackupPanel />
        </div>
      </div>
    </section>
  );
}

type SearchFilter =
  | "all"
  | "topics"
  | "definitions"
  | "theorems"
  | "proofs"
  | "examples"
  | "questions"
  | "widgets";

const SEARCH_FILTERS: { id: SearchFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "topics", label: "Topics" },
  { id: "definitions", label: "Definitions" },
  { id: "theorems", label: "Theorems" },
  { id: "proofs", label: "Proofs" },
  { id: "examples", label: "Examples" },
  { id: "questions", label: "Questions" },
  { id: "widgets", label: "Widgets" }
];

function CourseSearch({
  onSelectTopic,
  searchPool
}: {
  onSelectTopic: (topicId: UUID) => void;
  searchPool: CourseLearningWorkspaceProps["searchPool"];
}) {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<SearchFilter>("all");
  const [entries, setEntries] = React.useState<CourseSearchIndexEntry[]>([]);
  const [searchStatus, setSearchStatus] = React.useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const normalized = query.trim().toLowerCase();
  const ensureSearchIndex = React.useCallback(() => {
    if (searchStatus !== "idle") {
      return;
    }

    setSearchStatus("loading");
    import("@/lib/content/courseSearchIndex")
      .then((module) => {
        setEntries(module.fullCourseSearchIndex);
        setSearchStatus("ready");
      })
      .catch(() => {
        setSearchStatus("error");
      });
  }, [searchStatus]);

  const results = React.useMemo(() => {
    if (normalized.length < 2) {
      return [];
    }

    const topicResults =
      filter === "all" || filter === "topics"
        ? searchPool.topics
            .filter((topic) =>
              `${topic.code} ${topic.title} ${topic.summary}`
                .toLowerCase()
                .includes(normalized)
            )
            .map((topic) => ({
              id: topic.id,
              topicId: topic.id,
              title: `${topic.code} ${topic.title}`,
              type: "Topic"
            }))
        : [];
    const contentResults = (filter === "topics" ? [] : entries)
      .filter((entry) => entryMatchesSearchFilter(entry, filter))
      .filter((entry) =>
        `${entry.chapterCode} ${entry.code} ${entry.title} ${entry.contentType} ${entry.widgetKey} ${entry.qualityStatus}`
          .toLowerCase()
          .includes(normalized)
      )
      .slice(0, 10)
      .map((entry) => ({
        id: entry.id,
        topicId: entry.topicId,
        title: `${entry.code} ${entry.title}`,
        type: `${entry.contentType} · ${entry.qualityStatus}`
      }));

    return [...topicResults, ...contentResults].slice(0, 12);
  }, [entries, filter, normalized, searchPool.topics]);

  return (
    <div className="rounded-md border border-border bg-background p-3">
      <label className="grid gap-2 text-sm">
        <span className="flex items-center gap-2 font-medium">
          <Search className="size-4 text-primary" aria-hidden="true" />
          Course search
        </span>
        <input
          aria-label="Search course content"
          className="min-h-11 rounded-md border border-border bg-white px-3 py-2"
          onChange={(event) => {
            setQuery(event.target.value);
            if (event.target.value.trim()) {
              ensureSearchIndex();
            }
          }}
          onFocus={ensureSearchIndex}
          placeholder="Search definitions, theorems, examples, questions..."
          value={query}
        />
      </label>
      <div className="mt-3 flex gap-2 overflow-x-auto" aria-label="Search filters">
        {SEARCH_FILTERS.map((item) => (
          <button
            aria-pressed={filter === item.id}
            className="min-h-11 shrink-0 rounded-md border border-border bg-white px-3 py-2 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            key={item.id}
            onClick={() => setFilter(item.id)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      {normalized.length >= 2 ? (
        <div className="mt-3 grid gap-2">
          {searchStatus === "loading" ? (
            <p className="text-sm text-muted-foreground">Loading course index...</p>
          ) : null}
          {searchStatus === "error" ? (
            <p className="text-sm font-medium text-destructive">
              Search index could not be loaded. Topic search is still available.
            </p>
          ) : null}
          {results.length === 0 && searchStatus !== "loading" ? (
            <p className="text-sm text-muted-foreground">No matches yet.</p>
          ) : null}
          {results.map((result) => (
            <button
              className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              key={`${result.type}-${result.id}`}
              onClick={() => onSelectTopic(result.topicId)}
              type="button"
            >
              <span className="font-mono text-xs text-primary">{result.type}</span>
              <span className="mt-1 block line-clamp-2">
                <MathText text={result.title} />
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function entryMatchesSearchFilter(entry: CourseSearchIndexEntry, filter: SearchFilter) {
  switch (filter) {
    case "all":
      return true;
    case "topics":
      return false;
    case "definitions":
      return entry.contentType === "definition";
    case "theorems":
      return entry.contentType === "theorem";
    case "proofs":
      return entry.contentType === "proof";
    case "examples":
      return entry.title.toLowerCase().includes("worked examples");
    case "questions":
      return entry.title.toLowerCase().includes("practice");
    case "widgets":
      return (
        entry.widgetKey !== "active-recall" && entry.widgetKey !== "proof-step-fill"
      );
  }
}

function ChapterActionPanel({
  activeTopic,
  bossFight,
  lessons,
  onRequestContent,
  questions,
  setTab,
  widgetChallenges
}: {
  activeTopic: Topic;
  bossFight?: BossFightIndexEntry;
  lessons: LessonBlock[];
  onRequestContent: () => void;
  questions: Question[];
  setTab: (tab: LessonTab) => void;
  widgetChallenges: WidgetChallenge[];
}) {
  const progress = useProgressStore((state) => state.progress);
  const mastery = progress.topicProgress[activeTopic.id]?.masteryPercent ?? 0;
  const completedQuestions = questions.filter((question) =>
    progress.completedQuestionIds.includes(question.id)
  ).length;
  const nextAction: LessonTab =
    mastery < 40
      ? "learn"
      : completedQuestions < 3
        ? "practice"
        : bossFight
          ? "boss"
          : "review";

  return (
    <section className="mt-4 rounded-md border border-border bg-background p-3">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">{activeTopic.code} chapter landing</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Mastery {Math.round(mastery)}%, {completedQuestions} practice questions
            completed, {widgetChallenges.length} widget checkpoints.
          </p>
        </div>
        <button
          className="min-h-11 rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
          onClick={() => {
            setTab(nextAction);
            onRequestContent();
          }}
          type="button"
        >
          Next: {TABS.find((item) => item.id === nextAction)?.label}
        </button>
      </div>
      <div
        className="mt-3 flex gap-2 overflow-x-auto"
        aria-label="Lesson leaf navigation"
      >
        {lessons.map((lesson) => (
          <a
            className="min-h-11 shrink-0 rounded-md border border-border bg-white px-3 py-2 text-xs font-medium text-foreground"
            href={`#lesson-${lesson.id}`}
            key={lesson.id}
            onClick={() => {
              setTab("learn");
              onRequestContent();
            }}
          >
            {lesson.inventoryCode}
          </a>
        ))}
      </div>
    </section>
  );
}

function OnboardingPanel({
  latexInputExamples,
  onDismiss
}: {
  latexInputExamples: LatexInputExample[];
  onDismiss: () => void;
}) {
  const examples = latexInputExamples.slice(0, 6);
  const [sampleInput, setSampleInput] = React.useState("(x^2+1)/(2)");
  const tutorialComplete =
    sampleInput.includes("^") && sampleInput.includes("/") && sampleInput.includes("(");

  return (
    <section className="mt-4 rounded-md border border-primary/30 bg-primary/5 p-3">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <BookOpenCheck className="size-4 text-primary" aria-hidden="true" />
            First run setup
          </p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Create a local profile in the right rail, export progress for backups, and
            type answers with Maple-style input. Progress stays on this device.
          </p>
        </div>
        <button
          className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          disabled={!tutorialComplete}
          onClick={onDismiss}
          type="button"
        >
          Complete setup
        </button>
      </div>
      <div className="mt-3 grid gap-3 rounded-md border border-border bg-white p-3 md:grid-cols-[minmax(0,1fr)_220px]">
        <label className="grid gap-2 text-sm">
          Try a Maple-style answer
          <input
            aria-label="Onboarding math input practice"
            className="min-h-11 rounded-md border border-border bg-background px-3 py-2 font-mono"
            onChange={(event) => setSampleInput(event.target.value)}
            value={sampleInput}
          />
          <span className="text-xs text-muted-foreground">
            {MAPLE_STYLE_INPUT_DESCRIPTION}
          </span>
        </label>
        <div>
          <p className="text-sm font-medium">Rendered preview</p>
          <MathBlock className="mt-2" latex={mathInputToLatexPreview(sampleInput)} />
        </div>
      </div>
      <div className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        {examples.map((example) => (
          <div
            className="rounded border border-border bg-white px-3 py-2 text-sm"
            key={example.id}
          >
            <span className="font-medium">{example.label}</span>
            <code className="mt-1 block font-mono text-xs">{example.latex}</code>
            <span className="mt-1 block text-xs text-muted-foreground">
              {example.renderedHint}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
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
      className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-950"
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
        Lessons, worked examples, practice, widgets, and review queues load locally on
        demand so the first screen stays fast.
      </p>
      <button
        className="mt-3 min-h-11 rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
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

function LearnPanel({
  lessons,
  qualityEntries
}: {
  lessons: LessonBlock[];
  qualityEntries: CourseLearningWorkspaceProps["qualityEntries"];
}) {
  if (lessons.length === 0) {
    return <EmptyPanel label="lesson content" />;
  }

  const statusCounts = qualityEntries.reduce<Record<ContentQualityStatus, number>>(
    (counts, entry) => ({
      ...counts,
      [entry.status]: (counts[entry.status] ?? 0) + 1
    }),
    {
      authored: 0,
      "exam-ready": 0,
      generated: 0,
      reviewed: 0,
      "reviewed-reference": 0
    }
  );

  return (
    <div className="grid gap-3">
      <dl className="grid gap-2 rounded-md border border-border bg-background p-3 text-sm md:grid-cols-3">
        <Metric label="Exam-ready leaves" value={statusCounts["exam-ready"]} />
        <Metric label="Reviewed reference" value={statusCounts["reviewed-reference"]} />
        <Metric label="Generated leaves" value={statusCounts.generated} />
      </dl>
      <div className="rounded-md border border-primary/20 bg-primary/5 p-3 text-sm leading-6">
        <p className="font-semibold text-primary">Start from scratch path</p>
        <p className="mt-1 text-muted-foreground">
          Read each lesson in order: meaning, purpose, method, small example, trap, then
          the ready check. Every formula below is rendered for reading; only answers you
          type in Practice use Maple-style input.
        </p>
      </div>
      {lessons.map((lesson) => {
        const linkedQuality = qualityEntries.find((entry) =>
          entry.leafKey.startsWith(`${lesson.inventoryCode}#`)
        );

        return (
          <article
            className="rounded-md border border-border bg-background p-3"
            id={`lesson-${lesson.id}`}
            key={lesson.id}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-border bg-white px-2 py-1 font-mono text-xs text-primary">
                {lesson.inventoryCode}
              </span>
              <span className="rounded border border-border bg-white px-2 py-1 text-xs">
                {lesson.kind}
              </span>
              {linkedQuality ? (
                <span className="inline-flex items-center gap-1 rounded border border-primary/30 bg-primary/5 px-2 py-1 text-xs text-primary">
                  <BadgeCheck className="size-3" aria-hidden="true" />
                  {linkedQuality.status}
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 text-base font-semibold">
              <MathText text={lesson.title} />
            </h3>
            <LessonBodyText text={lesson.bodyMarkdown} />
            {lesson.bodyLatex ? (
              <div className="mt-3 rounded border border-border bg-white px-3 py-2 text-sm">
                Formal anchor: <InlineMath latex={lesson.bodyLatex} />
              </div>
            ) : null}
          </article>
        );
      })}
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

function LessonBodyText({ text }: { text: string }) {
  const sections = React.useMemo(() => splitTeachingSections(text), [text]);

  if (sections.length === 1 && sections[0]?.heading === "") {
    return (
      <MathText
        as="div"
        className="mt-2 text-sm leading-6 text-muted-foreground"
        text={text}
      />
    );
  }

  return (
    <div className="mt-3 grid gap-3">
      {sections.map((section) => (
        <section
          className="rounded border border-border bg-white px-3 py-2"
          key={section.heading}
        >
          <h4 className="text-xs font-semibold uppercase tracking-wide text-primary">
            {section.heading}
          </h4>
          <MathText
            as="div"
            className="mt-1 text-sm leading-6 text-muted-foreground"
            text={section.body}
          />
        </section>
      ))}
    </div>
  );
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

function ExamplesPanel({ examples }: { examples: WorkedExample[] }) {
  if (examples.length === 0) {
    return <EmptyPanel label="worked examples" />;
  }

  return (
    <div className="grid gap-3">
      {examples.map((example) => (
        <article
          className="rounded-md border border-border bg-background p-3"
          key={example.id}
        >
          <h3 className="text-base font-semibold">
            <MathText text={example.title} />
          </h3>
          <MathText
            as="div"
            className="mt-2 text-sm leading-6 text-muted-foreground"
            text={example.promptMarkdown}
          />
          <ol className="mt-3 grid gap-2">
            {example.stepsMarkdown.map((step, index) => (
              <li
                className="rounded border border-border bg-white px-3 py-2 text-sm"
                key={step}
              >
                {index + 1}. <MathText text={step} />
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm font-medium">
            <MathText text={example.conclusionMarkdown} />
          </p>
        </article>
      ))}
    </div>
  );
}

function PracticePanel({
  onSelectQuestionIndex,
  practiceSets,
  questions
}: {
  onSelectQuestionIndex: (index: number) => void;
  practiceSets: PracticeSet[];
  questions: Question[];
}) {
  if (practiceSets.length === 0 || questions.length === 0) {
    return <EmptyPanel label="practice questions" />;
  }

  const kindCounts = questions.reduce<Record<string, number>>((counts, question) => {
    counts[question.kind] = (counts[question.kind] ?? 0) + 1;
    return counts;
  }, {});
  const nonMcqCount = questions.filter((question) => question.kind !== "mcq").length;

  return (
    <div className="space-y-3">
      <div className="rounded-md border border-border bg-background p-3 text-sm leading-6">
        <p className="font-semibold">Mixed exam-style practice</p>
        <p className="mt-1 text-muted-foreground">
          {practiceSets.length} practice sets, {questions.length} questions,{" "}
          {nonMcqCount} typed or structured answers. Correct answers become SRS cards
          after the first successful attempt.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(kindCounts).map(([kind, count]) => (
            <span
              className="rounded border border-border bg-white px-2 py-1 font-mono text-xs"
              key={kind}
            >
              {questionKindLabel(kind)}: {count}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {questions.map((question, index) => (
          <button
            className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            key={question.id}
            onClick={() => onSelectQuestionIndex(index)}
            type="button"
          >
            <span className="font-mono text-xs text-primary">
              Difficulty {question.difficulty}
            </span>
            <span className="mt-1 block line-clamp-2">
              <MathText text={question.promptMarkdown} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function questionKindLabel(kind: string) {
  return kind === "free-form-latex" ? "maple-style" : kind;
}

function WidgetPanel({ widgetChallenges }: { widgetChallenges: WidgetChallenge[] }) {
  const [selectedWidgetKey, setSelectedWidgetKey] = React.useState(
    widgetChallenges[0]?.widgetKey ?? "active-recall"
  );
  const selectedChallenge =
    widgetChallenges.find((challenge) => challenge.widgetKey === selectedWidgetKey) ??
    widgetChallenges[0];

  return (
    <div className="space-y-3">
      {widgetChallenges.length > 0 ? (
        <div className="rounded-md border border-border bg-background p-3">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Keyboard className="size-4 text-primary" aria-hidden="true" />
            Widget challenges
          </p>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {widgetChallenges.map((challenge) => (
              <button
                aria-pressed={challenge.widgetKey === selectedWidgetKey}
                className="min-h-11 shrink-0 rounded-md border border-border bg-white px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                key={challenge.id}
                onClick={() => setSelectedWidgetKey(challenge.widgetKey)}
                type="button"
              >
                <span className="block font-medium">
                  <MathText text={challenge.title} />
                </span>
                <span className="mt-1 block font-mono text-xs">
                  {challenge.widgetKey}
                </span>
              </button>
            ))}
          </div>
          {selectedChallenge ? (
            <div className="mt-3 rounded border border-border bg-white px-3 py-2 text-sm">
              <p>
                <MathText text={selectedChallenge.promptMarkdown} />
              </p>
              <p className="mt-1 text-muted-foreground">
                Completion:{" "}
                <MathText text={selectedChallenge.successConditionMarkdown} /> +{" "}
                {selectedChallenge.xp} XP.
              </p>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="rounded-md border border-border bg-background p-3 text-sm text-muted-foreground">
          No visual widget is required for this reference chapter. Use the Learn and
          Review tabs for notation and workflow checks.
        </div>
      )}
      <CourseWidgetRenderer widgetKey={selectedWidgetKey} />
    </div>
  );
}

function BossSummary({ bossFight }: { bossFight?: BossFightIndexEntry }) {
  if (!bossFight) {
    return (
      <div className="rounded-md border border-border bg-background p-3 text-sm">
        This chapter is source logistics and does not require a timed boss fight.
      </div>
    );
  }

  return (
    <div className="rounded-md border border-border bg-background p-3">
      <p className="font-semibold">{bossFight.title}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {bossFight.description} The fight has {bossFight.questionCount} questions, no
        hints, a 10 minute timer, and a {bossFight.passingScorePercent}% pass mark.
      </p>
    </div>
  );
}

function DailyWarmupPanel({
  onSelectQuestionIndex,
  questions
}: {
  onSelectQuestionIndex: (index: number) => void;
  questions: Question[];
}) {
  const progress = useProgressStore((state) => state.progress);
  const srsCardsById = useProgressStore((state) => state.srsCardsById);
  const cards = React.useMemo(() => Object.values(srsCardsById), [srsCardsById]);
  const plan = React.useMemo(
    () => buildDailyWarmupPlan(cards, questions, progress, new Date(), 5),
    [cards, progress, questions]
  );
  const randomQuestionIndex = plan.randomQuestion
    ? questions.findIndex((question) => question.id === plan.randomQuestion?.id)
    : -1;

  return (
    <section className="rounded-md border border-border bg-background p-3">
      <h3 className="text-sm font-semibold">Daily Warmup</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {plan.dueCards.length} due SRS cards, {cards.length} total cards,{" "}
        {plan.randomQuestion
          ? "1 mastered-topic question ready"
          : "no mastered-topic question yet"}
        .
      </p>
      <div className="mt-3 grid gap-2 text-xs">
        {plan.dueCards.slice(0, 3).map((card) => (
          <WarmupCardSummary card={card} key={card.id} questions={questions} />
        ))}
      </div>
      {plan.randomQuestion && randomQuestionIndex >= 0 ? (
        <button
          className="mt-3 min-h-11 w-full rounded-md border border-border bg-white px-3 py-2 text-left text-sm"
          onClick={() => onSelectQuestionIndex(randomQuestionIndex)}
          type="button"
        >
          Start mixed question:{" "}
          <span className="line-clamp-2">
            <MathText text={plan.randomQuestion.promptMarkdown} />
          </span>
        </button>
      ) : (
        <p className="mt-3 rounded border border-border bg-white px-3 py-2 text-xs text-muted-foreground">
          Complete a few questions correctly to create SRS cards and unlock
          mastered-topic warmups.
        </p>
      )}
    </section>
  );
}

function WarmupCardSummary({
  card,
  questions
}: {
  card: SRSCard;
  questions: Question[];
}) {
  const question = questions.find((candidate) => candidate.id === card.questionId);
  return (
    <div className="rounded border border-border bg-white px-2 py-2">
      <p className="font-medium">{question?.tags[0] ?? "SRS card"}</p>
      <p className="mt-1 text-muted-foreground">
        Due {new Date(card.dueAt).toLocaleDateString()} because SM-2 scheduled this
        after a correct answer.
      </p>
    </div>
  );
}

function ReviewPanel({
  activeTopic,
  latexInputExamples,
  questions
}: {
  activeTopic: Topic;
  latexInputExamples: LatexInputExample[];
  questions: Question[];
}) {
  return (
    <div className="space-y-3">
      <div className="rounded-md border border-border bg-background p-3 text-sm leading-6">
        <p className="flex items-center gap-2 font-semibold">
          <BookOpenCheck className="size-4 text-primary" aria-hidden="true" />
          {activeTopic.code} review plan
        </p>
        <p className="mt-2 text-muted-foreground">
          Correct answers create SRS cards. This chapter exposes {questions.length}{" "}
          reviewable prompts across definitions, theorems, computations, applications,
          and proofs. Daily Warmup uses due cards first, then adds one mastered-topic
          mixed question.
        </p>
      </div>
      <div className="rounded-md border border-border bg-background p-3">
        <p className="text-sm font-semibold">Maple-style answer patterns</p>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {latexInputExamples.map((example) => (
            <div
              className="rounded border border-border bg-white px-3 py-2 text-sm"
              key={example.id}
            >
              <span className="font-medium">{example.label}</span>
              <code className="mt-1 block font-mono text-xs">{example.latex}</code>
              <span className="mt-2 block">
                Preview: <InlineMath latex={mathInputToLatexPreview(example.latex)} />
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {example.renderedHint}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MasteryDashboard({ topics }: { topics: Topic[] }) {
  const progress = useProgressStore((state) => state.progress);
  const bossFightAttemptsById = useGameStore((state) => state.bossFightAttemptsById);
  const bossAttempts = React.useMemo(
    () => Object.values(bossFightAttemptsById),
    [bossFightAttemptsById]
  );
  const topicProgress = topics.map((topic) => ({
    topic,
    mastery: progress.topicProgress[topic.id]?.masteryPercent ?? 0
  }));
  const weakCount = topicProgress.filter((item) => item.mastery < 70).length;

  return (
    <section className="rounded-md border border-border bg-background p-3">
      <h3 className="text-sm font-semibold">Mastery dashboard</h3>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <Metric label="Total XP" value={progress.totalXp} />
        <Metric label="Level" value={progress.level} />
        <Metric label="Weak chapters" value={weakCount} />
        <Metric label="Boss attempts" value={bossAttempts.length} />
      </dl>
      <div className="mt-3 max-h-52 space-y-2 overflow-auto pr-1">
        {topicProgress.map(({ topic, mastery }) => (
          <div key={topic.id}>
            <div className="flex justify-between gap-2 text-xs">
              <span>{topic.code}</span>
              <span>{Math.round(mastery)}%</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-white">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${Math.min(100, mastery)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface LocalProfile {
  id: string;
  name: string;
}

const PROFILE_LIST_KEY = "math1a-study-quest:profiles";
const ACTIVE_PROFILE_KEY = "math1a-study-quest:active-profile";

function ProfileBackupPanel() {
  const progress = useProgressStore((state) => state.progress);
  const attemptsById = useProgressStore((state) => state.attemptsById);
  const srsCardsById = useProgressStore((state) => state.srsCardsById);
  const applyProgress = useProgressStore((state) => state.applyProgress);
  const applySrsCards = useProgressStore((state) => state.applySrsCards);
  const upsertAttempt = useProgressStore((state) => state.upsertAttempt);
  const resetProgress = useProgressStore((state) => state.resetProgress);
  const xpEventsById = useGameStore((state) => state.xpEventsById);
  const achievementsById = useGameStore((state) => state.achievementsById);
  const bossFightAttemptsById = useGameStore((state) => state.bossFightAttemptsById);
  const attempts = React.useMemo(() => Object.values(attemptsById), [attemptsById]);
  const srsCards = React.useMemo(() => Object.values(srsCardsById), [srsCardsById]);
  const xpEvents = React.useMemo(() => Object.values(xpEventsById), [xpEventsById]);
  const achievements = React.useMemo(
    () => Object.values(achievementsById),
    [achievementsById]
  );
  const bossFightAttempts = React.useMemo(
    () => Object.values(bossFightAttemptsById),
    [bossFightAttemptsById]
  );
  const [profiles, setProfiles] = React.useState<LocalProfile[]>(() => readProfiles());
  const [profileId, setProfileId] = React.useState(() => {
    if (typeof window === "undefined") {
      return "default";
    }

    return window.localStorage.getItem(ACTIVE_PROFILE_KEY) ?? "default";
  });
  const [newProfileName, setNewProfileName] = React.useState("");
  const [renameProfileName, setRenameProfileName] = React.useState("");
  const [backupText, setBackupText] = React.useState("");
  const [message, setMessage] = React.useState("");

  function buildBackup(activeProfileId = profileId) {
    return createProgressBackup({
      schemaVersion: 1,
      exportedAt: nowIso(),
      activeProfileId,
      progress,
      attempts,
      srsCards,
      xpEvents,
      achievements,
      bossFightAttempts
    });
  }

  function saveProfiles(nextProfiles: LocalProfile[]) {
    setProfiles(nextProfiles);
    window.localStorage.setItem(PROFILE_LIST_KEY, JSON.stringify(nextProfiles));
  }

  function createProfile() {
    const name = newProfileName.trim();
    if (!name) {
      setMessage("Enter a profile name first.");
      return;
    }

    const profile: LocalProfile = {
      id: `profile-${crypto.randomUUID()}`,
      name
    };
    saveProfiles([...profiles, profile]);
    setNewProfileName("");
    switchProfile(profile.id);
  }

  function renameProfile() {
    const name = renameProfileName.trim();
    if (!name) {
      setMessage("Enter a new profile name first.");
      return;
    }

    saveProfiles(
      profiles.map((profile) =>
        profile.id === profileId ? { ...profile, name } : profile
      )
    );
    setRenameProfileName("");
    setMessage("Profile renamed.");
  }

  function exportBackup() {
    const backup = buildBackup();
    setBackupText(backup);
    window.localStorage.setItem(makeProfileStorageKey(profileId), backup);
    downloadTextFile(`math1a-${profileId}-backup.json`, backup);
    setMessage("Progress exported, downloaded, and saved to this local profile.");
  }

  function importBackupText(value = backupText) {
    try {
      const parsed = parseProgressBackup(value);
      applyBackupPayload(parsed);
      ensureProfileExists(parsed.activeProfileId, parsed.activeProfileId);
      setProfileId(parsed.activeProfileId);
      window.localStorage.setItem(ACTIVE_PROFILE_KEY, parsed.activeProfileId);
      window.localStorage.setItem(makeProfileStorageKey(parsed.activeProfileId), value);
      setMessage("Progress backup imported.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? `Could not import this backup: ${error.message}`
          : "Could not import this backup."
      );
    }
  }

  async function importBackupFile(file: File) {
    const text = await file.text();
    setBackupText(text);
    importBackupText(text);
  }

  function applyBackupPayload(parsed: ReturnType<typeof parseProgressBackup>) {
    useProgressStore.setState({ attemptsById: {} });
    applyProgress(parsed.progress);
    applySrsCards(parsed.srsCards);
    parsed.attempts.forEach(upsertAttempt);
    useGameStore.setState({
      xpEventsById: Object.fromEntries(
        parsed.xpEvents.map((event) => [event.id, event])
      ),
      achievementsById: Object.fromEntries(
        parsed.achievements.map((achievement) => [achievement.id, achievement])
      ),
      bossFightAttemptsById: Object.fromEntries(
        parsed.bossFightAttempts.map((attempt) => [attempt.id, attempt])
      )
    });
  }

  function ensureProfileExists(nextProfileId: string, fallbackName: string) {
    if (profiles.some((profile) => profile.id === nextProfileId)) {
      return;
    }

    saveProfiles([...profiles, { id: nextProfileId, name: fallbackName }]);
  }

  function switchProfile(nextProfileId: string) {
    const currentBackup = buildBackup(profileId);
    window.localStorage.setItem(makeProfileStorageKey(profileId), currentBackup);
    setProfileId(nextProfileId);
    window.localStorage.setItem(ACTIVE_PROFILE_KEY, nextProfileId);
    const stored = window.localStorage.getItem(makeProfileStorageKey(nextProfileId));
    if (stored) {
      setBackupText(stored);
      try {
        applyBackupPayload(parseProgressBackup(stored));
        setMessage(`Loaded local profile ${profileName(profiles, nextProfileId)}.`);
      } catch (error) {
        resetProgress();
        applySrsCards([]);
        useGameStore.getState().resetGameState();
        setMessage(
          error instanceof Error
            ? `Profile backup was corrupt: ${error.message}`
            : "Profile backup was corrupt. Started an empty local profile."
        );
      }
    } else {
      resetProgress();
      applySrsCards([]);
      useGameStore.getState().resetGameState();
      setBackupText("");
      setMessage(
        `Started empty local profile ${profileName(profiles, nextProfileId)}.`
      );
    }
  }

  return (
    <section className="rounded-md border border-border bg-background p-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <UserRound className="size-4 text-primary" aria-hidden="true" />
        Local profile and backup
      </h3>
      <label className="mt-3 grid gap-1 text-sm">
        Profile
        <select
          className="min-h-11 rounded-md border border-border bg-white px-3 py-2"
          onChange={(event) => switchProfile(event.target.value)}
          value={profileId}
        >
          {profiles.map((profile) => (
            <option key={profile.id} value={profile.id}>
              {profile.name}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-3 grid gap-2">
        <label className="grid gap-1 text-xs">
          New profile
          <input
            className="min-h-11 rounded-md border border-border bg-white px-3 py-2"
            onChange={(event) => setNewProfileName(event.target.value)}
            placeholder="Student name"
            value={newProfileName}
          />
        </label>
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium"
          onClick={createProfile}
          type="button"
        >
          <Plus className="size-4" aria-hidden="true" />
          Create profile
        </button>
        <label className="grid gap-1 text-xs">
          Rename active profile
          <input
            className="min-h-11 rounded-md border border-border bg-white px-3 py-2"
            onChange={(event) => setRenameProfileName(event.target.value)}
            placeholder={profileName(profiles, profileId)}
            value={renameProfileName}
          />
        </label>
        <button
          className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium"
          onClick={renameProfile}
          type="button"
        >
          Rename
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium"
          onClick={exportBackup}
          type="button"
        >
          <Download className="size-4" aria-hidden="true" />
          Export JSON
        </button>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium">
          <Upload className="size-4" aria-hidden="true" />
          Import file
          <input
            accept="application/json"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                void importBackupFile(file);
              }
            }}
            type="file"
          />
        </label>
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium"
          onClick={() => importBackupText()}
          type="button"
        >
          Import text
        </button>
      </div>
      <textarea
        aria-label="Progress backup JSON"
        className="mt-3 min-h-24 w-full rounded-md border border-border bg-white px-3 py-2 font-mono text-xs"
        onChange={(event) => setBackupText(event.target.value)}
        placeholder="Exported progress JSON appears here for recovery."
        value={backupText}
      />
      <p className="mt-2 min-h-5 text-xs text-muted-foreground">{message}</p>
    </section>
  );
}

function readProfiles(): LocalProfile[] {
  if (typeof window === "undefined") {
    return [{ id: "default", name: "Default" }];
  }

  try {
    const parsed = JSON.parse(
      window.localStorage.getItem(PROFILE_LIST_KEY) ?? "[]"
    ) as LocalProfile[];
    if (
      Array.isArray(parsed) &&
      parsed.every(
        (profile) => typeof profile.id === "string" && typeof profile.name === "string"
      ) &&
      parsed.length > 0
    ) {
      return parsed;
    }
  } catch {
    // A corrupt profile list should not block local study.
  }

  return [{ id: "default", name: "Default" }];
}

function profileName(profiles: LocalProfile[], profileId: string) {
  return profiles.find((profile) => profile.id === profileId)?.name ?? profileId;
}

function downloadTextFile(filename: string, text: string) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded border border-border bg-white px-2 py-2">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono">{value}</dd>
    </div>
  );
}
