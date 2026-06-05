import Dexie, { type Table } from "dexie";
import type {
  AnswerHelp,
  BossFight,
  BossFightAttempt,
  Chapter,
  LatexInputExample,
  LessonBlock,
  PracticeSet,
  Question,
  QuestionAttempt,
  QuestionGroup,
  SRSCard,
  SettingsSnapshot,
  SubTopic,
  Topic,
  UserProgress,
  UUID,
  WidgetChallenge,
  WorkedExample,
  XPEvent
} from "@/lib/content";

export const DATABASE_NAME = "math1a-study-quest";

export const V1_STORES = {
  topics: "id, code, strand, course, updatedAt",
  subTopics:
    "id, topicId, code, contentType, interactivityCandidate, priority, updatedAt",
  questions: "id, topicId, subTopicId, kind, difficulty, updatedAt",
  questionAttempts:
    "id, questionId, topicId, subTopicId, result, completedAt, updatedAt",
  userProgress: "id, level, totalXp, lastStudyDate, updatedAt",
  xpEvents: "id, reason, occurredAt, questionId, achievementId, updatedAt",
  achievements: "id, key, state, unlockedAt, updatedAt",
  srsCards: "id, questionId, topicId, subTopicId, state, dueAt, updatedAt",
  settings: "id, updatedAt"
} as const;

export const V2_STORES = {
  ...V1_STORES,
  bossFights: "id, key, topicId, updatedAt",
  bossFightAttempts: "id, bossFightId, passed, scorePercent, completedAt, updatedAt"
} as const;

export const V3_STORES = {
  ...V2_STORES,
  chapters: "id, code, strand, updatedAt",
  lessonBlocks:
    "id, chapterId, topicId, subTopicId, inventoryCode, kind, coverageStatus, updatedAt",
  workedExamples: "id, chapterId, topicId, subTopicId, inventoryCode, updatedAt",
  practiceSets: "id, chapterId, topicId, subTopicId, inventoryCode, updatedAt"
} as const;

export const V4_STORES = {
  ...V3_STORES,
  questionGroups: "id, chapterCode, topicId, updatedAt",
  widgetChallenges: "id, chapterCode, topicId, widgetKey, updatedAt",
  answerHelp: "id, questionId, updatedAt",
  latexInputExamples: "id, category, updatedAt"
} as const;

// v5 retires the achievements feature; the table is dropped from the schema.
export const V5_STORES = {
  ...V4_STORES,
  achievements: null
} as const;

export class Math1ADatabase extends Dexie {
  chapters!: Table<Chapter, UUID>;
  topics!: Table<Topic, UUID>;
  subTopics!: Table<SubTopic, UUID>;
  lessonBlocks!: Table<LessonBlock, UUID>;
  workedExamples!: Table<WorkedExample, UUID>;
  practiceSets!: Table<PracticeSet, UUID>;
  questions!: Table<Question, UUID>;
  questionGroups!: Table<QuestionGroup, UUID>;
  widgetChallenges!: Table<WidgetChallenge, UUID>;
  answerHelp!: Table<AnswerHelp, UUID>;
  latexInputExamples!: Table<LatexInputExample, UUID>;
  questionAttempts!: Table<QuestionAttempt, UUID>;
  userProgress!: Table<UserProgress, UUID>;
  xpEvents!: Table<XPEvent, UUID>;
  bossFights!: Table<BossFight, UUID>;
  bossFightAttempts!: Table<BossFightAttempt, UUID>;
  srsCards!: Table<SRSCard, UUID>;
  settings!: Table<SettingsSnapshot, UUID>;

  constructor() {
    super(DATABASE_NAME);
    this.version(1).stores(V1_STORES);
    this.version(2)
      .stores(V2_STORES)
      .upgrade(() => {
        // v2 adds boss-fight records; existing local progress remains valid.
      });
    this.version(3)
      .stores(V3_STORES)
      .upgrade(() => {
        // v3 adds full-course teaching records generated from the audited notes.
      });
    this.version(4)
      .stores(V4_STORES)
      .upgrade(() => {
        // v4 adds authored-overlay records and input-help metadata; progress rows are unchanged.
      });
    this.version(5)
      .stores(V5_STORES)
      .upgrade(() => {
        // v5 removes the achievements feature; progress and XP rows are unchanged.
      });
    this.registerFutureMigrationScaffold();
  }

  private registerFutureMigrationScaffold() {
    // Add `this.version(5).stores({...}).upgrade(...)` here when the JSON record contract changes.
  }
}

let browserDatabase: Math1ADatabase | undefined;

export function getMath1ADatabase() {
  if (typeof window === "undefined") {
    return null;
  }

  browserDatabase ??= new Math1ADatabase();
  return browserDatabase;
}

export function closeMath1ADatabaseForTests() {
  browserDatabase?.close();
  browserDatabase = undefined;
}
