import Dexie, { type Table } from "dexie";
import type {
  Achievement,
  Question,
  QuestionAttempt,
  SRSCard,
  SettingsSnapshot,
  SubTopic,
  Topic,
  UserProgress,
  UUID,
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

export class Math1ADatabase extends Dexie {
  topics!: Table<Topic, UUID>;
  subTopics!: Table<SubTopic, UUID>;
  questions!: Table<Question, UUID>;
  questionAttempts!: Table<QuestionAttempt, UUID>;
  userProgress!: Table<UserProgress, UUID>;
  xpEvents!: Table<XPEvent, UUID>;
  achievements!: Table<Achievement, UUID>;
  srsCards!: Table<SRSCard, UUID>;
  settings!: Table<SettingsSnapshot, UUID>;

  constructor() {
    super(DATABASE_NAME);
    this.version(1).stores(V1_STORES);
    this.registerFutureMigrationScaffold();
  }

  private registerFutureMigrationScaffold() {
    // Add `this.version(2).stores({...}).upgrade(...)` here when the JSON record contract changes.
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
