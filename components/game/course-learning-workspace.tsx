"use client";

import { Download, Search, Upload, UserRound } from "lucide-react";
import * as React from "react";
import { FullCourseTopicWidget } from "@/components/widgets";
import type {
  BossFight,
  LessonBlock,
  PracticeSet,
  Question,
  Topic,
  UUID,
  WorkedExample
} from "@/lib/content";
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
  bossFights: BossFight[];
  examples: WorkedExample[];
  lessons: LessonBlock[];
  onSelectQuestionIndex: (index: number) => void;
  onSelectTopic: (topicId: UUID) => void;
  practiceSets: PracticeSet[];
  questions: Question[];
  searchPool: {
    lessons: LessonBlock[];
    questions: Question[];
    topics: Topic[];
    workedExamples: WorkedExample[];
  };
  topics: Topic[];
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
  examples,
  lessons,
  onSelectQuestionIndex,
  onSelectTopic,
  practiceSets,
  questions,
  searchPool,
  topics
}: CourseLearningWorkspaceProps) {
  const [tab, setTab] = React.useState<LessonTab>("learn");
  const firstLesson = lessons[0];
  const widgetKey = firstLesson?.widgetKey ?? "active-recall";

  return (
    <section className="rounded-lg border border-border bg-white/82 p-4 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row">
        <div className="min-w-0 flex-1">
          <CourseSearch
            onSelectTopic={onSelectTopic}
            searchPool={searchPool}
            topics={topics}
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
                onClick={() => setTab(item.id)}
                role="tab"
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4" role="tabpanel">
            {tab === "learn" ? <LearnPanel lessons={lessons} /> : null}
            {tab === "examples" ? <ExamplesPanel examples={examples} /> : null}
            {tab === "practice" ? (
              <PracticePanel
                onSelectQuestionIndex={onSelectQuestionIndex}
                practiceSets={practiceSets}
                questions={questions}
              />
            ) : null}
            {tab === "widget" ? <FullCourseTopicWidget widgetKey={widgetKey} /> : null}
            {tab === "boss" ? (
              <BossSummary
                bossFight={bossFights.find((fight) => fight.topicId === activeTopic.id)}
              />
            ) : null}
            {tab === "review" ? (
              <ReviewPanel activeTopic={activeTopic} questions={questions} />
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
  searchPool,
  topics
}: {
  onSelectTopic: (topicId: UUID) => void;
  searchPool: CourseLearningWorkspaceProps["searchPool"];
  topics: Topic[];
}) {
  const [query, setQuery] = React.useState("");
  const normalized = query.trim().toLowerCase();
  const results = React.useMemo(() => {
    if (normalized.length < 2) {
      return [];
    }

    const topicResults = topics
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
    const lessonResults = searchPool.lessons
      .filter((lesson) =>
        `${lesson.inventoryCode} ${lesson.title} ${lesson.bodyMarkdown}`
          .toLowerCase()
          .includes(normalized)
      )
      .slice(0, 8)
      .map((lesson) => ({
        id: lesson.id,
        topicId: lesson.topicId,
        title: `${lesson.inventoryCode} ${lesson.title}`,
        type: "Lesson"
      }));
    const questionResults = searchPool.questions
      .filter((question) =>
        `${question.promptMarkdown} ${question.solutionMarkdown} ${question.tags.join(" ")}`
          .toLowerCase()
          .includes(normalized)
      )
      .slice(0, 8)
      .map((question) => ({
        id: question.id,
        topicId: question.topicId,
        title: question.promptMarkdown,
        type: "Question"
      }));

    return [...topicResults, ...lessonResults, ...questionResults].slice(0, 12);
  }, [normalized, searchPool.lessons, searchPool.questions, topics]);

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
              <span className="mt-1 block line-clamp-2">{result.title}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function LearnPanel({ lessons }: { lessons: LessonBlock[] }) {
  return (
    <div className="grid gap-3">
      {lessons.slice(0, 12).map((lesson) => (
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
          </div>
          <h3 className="mt-2 text-base font-semibold">{lesson.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {lesson.bodyMarkdown}
          </p>
        </article>
      ))}
      {lessons.length > 12 ? (
        <p className="text-sm text-muted-foreground">
          Showing 12 of {lessons.length} lesson blocks for this chapter. Use search for
          a specific leaf.
        </p>
      ) : null}
    </div>
  );
}

function ExamplesPanel({ examples }: { examples: WorkedExample[] }) {
  return (
    <div className="grid gap-3">
      {examples.slice(0, 8).map((example) => (
        <article
          className="rounded-md border border-border bg-background p-3"
          key={example.id}
        >
          <h3 className="text-base font-semibold">{example.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {example.promptMarkdown}
          </p>
          <ol className="mt-3 grid gap-2">
            {example.stepsMarkdown.map((step, index) => (
              <li
                className="rounded border border-border bg-white px-3 py-2 text-sm"
                key={step}
              >
                {index + 1}. {step}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm font-medium">{example.conclusionMarkdown}</p>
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
  return (
    <div className="space-y-3">
      <div className="rounded-md border border-border bg-background p-3 text-sm leading-6">
        {practiceSets.length} practice sets, {questions.length} questions, all SRS
        eligible after the first correct attempt.
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {questions.slice(0, 12).map((question, index) => (
          <button
            className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            key={question.id}
            onClick={() => onSelectQuestionIndex(index)}
            type="button"
          >
            <span className="font-mono text-xs text-primary">
              Difficulty {question.difficulty}
            </span>
            <span className="mt-1 block line-clamp-2">{question.promptMarkdown}</span>
          </button>
        ))}
      </div>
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
  questions
}: {
  activeTopic: Topic;
  questions: Question[];
}) {
  return (
    <div className="rounded-md border border-border bg-background p-3 text-sm leading-6">
      <p className="font-semibold">{activeTopic.code} review plan</p>
      <p className="mt-2 text-muted-foreground">
        Correct answers create SRS cards. This chapter currently exposes{" "}
        {questions.length} reviewable prompts across definitions, theorems,
        computations, applications, and proofs.
      </p>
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
    } catch {
      setMessage("Could not import this backup.");
    }
  }

  function switchProfile(nextProfileId: string) {
    setProfileId(nextProfileId);
    window.localStorage.setItem("math1a-study-quest:active-profile", nextProfileId);
    const stored = window.localStorage.getItem(makeProfileStorageKey(nextProfileId));
    if (stored) {
      setBackupText(stored);
      const parsed = parseProgressBackup(stored);
      applyProgress(parsed.progress);
      parsed.attempts.forEach(upsertAttempt);
      setMessage(`Loaded local profile ${nextProfileId}.`);
    } else {
      resetProgress();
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
