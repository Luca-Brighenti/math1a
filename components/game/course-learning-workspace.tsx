"use client";

import {
  BadgeCheck,
  BookOpenCheck,
  Download,
  Keyboard,
  Search,
  Upload,
  UserRound
} from "lucide-react";
import dynamic from "next/dynamic";
import * as React from "react";
import { Math as InlineMath, MathText } from "@/components/math";
import type {
  BossFight,
  ContentQualityStatus,
  LatexInputExample,
  LessonBlock,
  PracticeSet,
  Question,
  Topic,
  UUID,
  WidgetChallenge,
  WorkedExample
} from "@/lib/content";
import type { CourseSearchIndexEntry } from "@/lib/content/fullCourseIndex";
import {
  createProgressBackup,
  makeProfileStorageKey,
  nowIso,
  parseProgressBackup,
  useGameStore,
  useProgressStore
} from "@/lib/state";

type LessonTab = "learn" | "examples" | "practice" | "widget" | "boss" | "review";

const FullCourseTopicWidget = dynamic(
  () =>
    import("@/components/widgets/full-course-topic").then(
      (module) => module.FullCourseTopicWidget
    ),
  {
    loading: () => (
      <div className="rounded-md border border-border bg-background p-4 text-sm text-muted-foreground">
        Loading widget...
      </div>
    ),
    ssr: false
  }
);

interface CourseLearningWorkspaceProps {
  activeTopic: Topic;
  bossFights: BossFight[];
  error: string;
  examples: WorkedExample[];
  latexInputExamples: LatexInputExample[];
  lessons: LessonBlock[];
  loading: boolean;
  onSelectQuestionIndex: (index: number) => void;
  onSelectTopic: (topicId: UUID) => void;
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
    entries: CourseSearchIndexEntry[];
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
  error,
  examples,
  latexInputExamples,
  lessons,
  loading,
  onSelectQuestionIndex,
  onSelectTopic,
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
                onClick={() => setTab(item.id)}
                role="tab"
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4" role="tabpanel">
            {loading ? <LoadingPanel /> : null}
            {!loading && error ? <ErrorPanel message={error} /> : null}
            {!loading && !error && tab === "learn" ? (
              <LearnPanel lessons={lessons} qualityEntries={qualityEntries} />
            ) : null}
            {!loading && !error && tab === "examples" ? (
              <ExamplesPanel examples={examples} />
            ) : null}
            {!loading && !error && tab === "practice" ? (
              <PracticePanel
                onSelectQuestionIndex={onSelectQuestionIndex}
                practiceSets={practiceSets}
                questions={questions}
              />
            ) : null}
            {!loading && !error && tab === "widget" ? (
              <WidgetPanel key={activeTopic.id} widgetChallenges={widgetChallenges} />
            ) : null}
            {!loading && !error && tab === "boss" ? (
              <BossSummary
                bossFight={bossFights.find((fight) => fight.topicId === activeTopic.id)}
              />
            ) : null}
            {!loading && !error && tab === "review" ? (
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
          <ProfileBackupPanel />
        </div>
      </div>
    </section>
  );
}

function CourseSearch({
  onSelectTopic,
  searchPool
}: {
  onSelectTopic: (topicId: UUID) => void;
  searchPool: CourseLearningWorkspaceProps["searchPool"];
}) {
  const [query, setQuery] = React.useState("");
  const normalized = query.trim().toLowerCase();
  const results = React.useMemo(() => {
    if (normalized.length < 2) {
      return [];
    }

    const topicResults = searchPool.topics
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
      }));
    const contentResults = searchPool.entries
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
  }, [normalized, searchPool.entries, searchPool.topics]);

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
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search definitions, theorems, examples, questions..."
          value={query}
        />
      </label>
      {results.length > 0 ? (
        <div className="mt-3 grid gap-2">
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

function OnboardingPanel({
  latexInputExamples,
  onDismiss
}: {
  latexInputExamples: LatexInputExample[];
  onDismiss: () => void;
}) {
  const examples = latexInputExamples.slice(0, 6);

  return (
    <section className="mt-4 rounded-md border border-primary/30 bg-primary/5 p-3">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <BookOpenCheck className="size-4 text-primary" aria-hidden="true" />
            First run setup
          </p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Pick a local profile in the right rail, export progress for backups, and
            type answers with ordinary LaTeX syntax. Progress stays on this device.
          </p>
        </div>
        <button
          className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={onDismiss}
          type="button"
        >
          Start studying
        </button>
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
      {lessons.map((lesson) => {
        const linkedQuality = qualityEntries.find((entry) =>
          entry.leafKey.startsWith(`${lesson.inventoryCode}#`)
        );

        return (
          <article
            className="rounded-md border border-border bg-background p-3"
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
            <MathText
              as="div"
              className="mt-2 text-sm leading-6 text-muted-foreground"
              text={lesson.bodyMarkdown}
            />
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
              {kind}: {count}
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
      <FullCourseTopicWidget widgetKey={selectedWidgetKey} />
    </div>
  );
}

function BossSummary({ bossFight }: { bossFight?: BossFight }) {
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
        {bossFight.description} The fight has {bossFight.questionIds.length} questions,
        no hints, a 10 minute timer, and a {bossFight.passingScorePercent}% pass mark.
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
        <p className="text-sm font-semibold">LaTeX answer patterns</p>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {latexInputExamples.map((example) => (
            <div
              className="rounded border border-border bg-white px-3 py-2 text-sm"
              key={example.id}
            >
              <span className="font-medium">{example.label}</span>
              <code className="mt-1 block font-mono text-xs">{example.latex}</code>
              <span className="mt-2 block">
                Preview: <InlineMath latex={example.latex} />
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

function ProfileBackupPanel() {
  const progress = useProgressStore((state) => state.progress);
  const attemptsById = useProgressStore((state) => state.attemptsById);
  const applyProgress = useProgressStore((state) => state.applyProgress);
  const upsertAttempt = useProgressStore((state) => state.upsertAttempt);
  const resetProgress = useProgressStore((state) => state.resetProgress);
  const xpEventsById = useGameStore((state) => state.xpEventsById);
  const achievementsById = useGameStore((state) => state.achievementsById);
  const bossFightAttemptsById = useGameStore((state) => state.bossFightAttemptsById);
  const attempts = React.useMemo(() => Object.values(attemptsById), [attemptsById]);
  const xpEvents = React.useMemo(() => Object.values(xpEventsById), [xpEventsById]);
  const achievements = React.useMemo(
    () => Object.values(achievementsById),
    [achievementsById]
  );
  const bossFightAttempts = React.useMemo(
    () => Object.values(bossFightAttemptsById),
    [bossFightAttemptsById]
  );
  const [profileId, setProfileId] = React.useState(() => {
    if (typeof window === "undefined") {
      return "default";
    }

    return (
      window.localStorage.getItem("math1a-study-quest:active-profile") ?? "default"
    );
  });
  const [backupText, setBackupText] = React.useState("");
  const [message, setMessage] = React.useState("");

  function exportBackup() {
    const backup = createProgressBackup({
      schemaVersion: 1,
      exportedAt: nowIso(),
      activeProfileId: profileId,
      progress,
      attempts,
      xpEvents,
      achievements,
      bossFightAttempts
    });
    setBackupText(backup);
    window.localStorage.setItem(makeProfileStorageKey(profileId), backup);
    setMessage("Progress exported and saved to this local profile.");
  }

  function importBackup() {
    try {
      const parsed = parseProgressBackup(backupText);
      useProgressStore.setState({ attemptsById: {} });
      applyProgress(parsed.progress);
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
      setProfileId(parsed.activeProfileId);
      window.localStorage.setItem(
        "math1a-study-quest:active-profile",
        parsed.activeProfileId
      );
      setMessage("Progress backup imported.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? `Could not import this backup: ${error.message}`
          : "Could not import this backup."
      );
    }
  }

  function switchProfile(nextProfileId: string) {
    setProfileId(nextProfileId);
    window.localStorage.setItem("math1a-study-quest:active-profile", nextProfileId);
    const stored = window.localStorage.getItem(makeProfileStorageKey(nextProfileId));
    if (stored) {
      setBackupText(stored);
      try {
        const parsed = parseProgressBackup(stored);
        useProgressStore.setState({ attemptsById: {} });
        applyProgress(parsed.progress);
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
        setMessage(`Loaded local profile ${nextProfileId}.`);
      } catch (error) {
        resetProgress();
        useGameStore.getState().resetGameState();
        setMessage(
          error instanceof Error
            ? `Profile backup was corrupt: ${error.message}`
            : "Profile backup was corrupt. Started an empty local profile."
        );
      }
    } else {
      resetProgress();
      useGameStore.getState().resetGameState();
      setMessage(`Started empty local profile ${nextProfileId}.`);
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
          <option value="default">Default</option>
          <option value="student-a">Student A</option>
          <option value="student-b">Student B</option>
        </select>
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium"
          onClick={exportBackup}
          type="button"
        >
          <Download className="size-4" aria-hidden="true" />
          Export
        </button>
        <button
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium"
          onClick={importBackup}
          type="button"
        >
          <Upload className="size-4" aria-hidden="true" />
          Import
        </button>
      </div>
      <textarea
        aria-label="Progress backup JSON"
        className="mt-3 min-h-24 w-full rounded-md border border-border bg-white px-3 py-2 font-mono text-xs"
        onChange={(event) => setBackupText(event.target.value)}
        placeholder="Exported progress JSON appears here."
        value={backupText}
      />
      <p className="mt-2 min-h-5 text-xs text-muted-foreground">{message}</p>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded border border-border bg-white px-2 py-2">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono">{value}</dd>
    </div>
  );
}
