export type UUID = string;
export type ISODateString = string;
export type LocalDateString = string;

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export interface JsonObject {
  readonly [key: string]: JsonValue;
}

export type CourseStrand = "algebra" | "calculus" | "revision";
export type CourseCode = "MATH1131" | "MATH1141" | "shared";
export type Difficulty = 1 | 2 | 3;
export type VisualStyle = "clean-academic-retro" | "clean-academic" | "minimal";
export type MathInputMode = "maple-style" | "structured-only" | "hybrid";
export type MotionPreference = "system" | "reduced" | "full";

export type ContentType =
  | "definition"
  | "theorem"
  | "proof"
  | "computation"
  | "application";

export type InteractivityCandidate =
  | "drag"
  | "step-fill"
  | "plot"
  | "match"
  | "compute"
  | "none";

export type QuestionKind =
  | "mcq"
  | "numeric"
  | "free-form-latex"
  | "vector"
  | "matrix"
  | "step-derivation";

export type CoverageStatus = "covered" | "partial" | "gap";
export type ContentQualityStatus =
  | "generated"
  | "authored"
  | "reviewed"
  | "reviewed-reference"
  | "exam-ready";
export type LessonBlockKind =
  | "concept"
  | "definition"
  | "theorem"
  | "proof"
  | "computation"
  | "application";

export type AttemptResult = "correct" | "incorrect" | "solution-shown";
export type SRSCardState = "new" | "learning" | "review" | "relearning";
export type SRSReviewGrade = 0 | 1 | 2 | 3 | 4 | 5;

export interface SyncedRecord {
  id: UUID;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface SourceRef {
  sourceId: string;
  sourceFile: string;
  pageStart?: number;
  pageEnd?: number;
  sectionCode?: string;
  note?: string;
}

export interface SettingsSnapshot extends SyncedRecord {
  visualStyle: VisualStyle;
  mathInputMode: MathInputMode;
  motionPreference: MotionPreference;
  showMath1141Extensions: boolean;
  preferredStrand?: CourseStrand;
  dailyWarmupTargetMinutes: number;
  soundEnabled: boolean;
}

export interface Topic extends SyncedRecord {
  code: string;
  strand: CourseStrand;
  course: CourseCode;
  title: string;
  summary: string;
  order: number;
  prerequisiteTopicIds: UUID[];
  subTopicIds: UUID[];
  sourceRefs: SourceRef[];
  masteryUnlockThreshold: number;
  isExtension: boolean;
}

export interface Chapter extends SyncedRecord {
  code: string;
  strand: CourseStrand;
  title: string;
  order: number;
  topicIds: UUID[];
  sourceRefs: SourceRef[];
  summary: string;
}

export interface SubTopic extends SyncedRecord {
  topicId: UUID;
  code: string;
  title: string;
  order: number;
  contentType: ContentType;
  interactivityCandidate: InteractivityCandidate;
  priority: Difficulty;
  sourceRefs: SourceRef[];
  questionIds: UUID[];
  lessonMarkdown?: string;
}

export interface SubLesson {
  id: UUID;
  chapterCode: string;
  topicId: UUID;
  code: string;
  title: string;
  summary?: string;
  order: number;
  lessonBlockIds: UUID[];
  workedExampleIds: UUID[];
  questionIds: UUID[];
  quickCheckCount: number;
}

export interface LessonBlock extends SyncedRecord {
  chapterId: UUID;
  topicId: UUID;
  subTopicId: UUID;
  inventoryCode: string;
  kind: LessonBlockKind;
  title: string;
  bodyMarkdown: string;
  eli5Markdown?: string;
  // Optional prior-knowledge primer rendered as a new lesson step that
  // precedes "The Big Idea". Currently authored for revision (R1) lessons to
  // surface domain/range, interval notation, and other prerequisites before
  // the main concept.
  priorKnowledgeMarkdown?: string;
  bodyLatex?: string;
  visualDirective?: string;
  sourceRefs: SourceRef[];
  coverageStatus: CoverageStatus;
  widgetKey?: string;
  questionIds: UUID[];
}

export interface WorkedExample extends SyncedRecord {
  chapterId: UUID;
  topicId: UUID;
  subTopicId: UUID;
  inventoryCode: string;
  title: string;
  promptMarkdown: string;
  stepsMarkdown: string[];
  conclusionMarkdown: string;
  sourceRefs: SourceRef[];
}

export interface PracticeSet extends SyncedRecord {
  chapterId: UUID;
  topicId: UUID;
  subTopicId: UUID;
  inventoryCode: string;
  title: string;
  questionIds: UUID[];
  srsEligible: boolean;
  sourceRefs: SourceRef[];
}

export interface WidgetChallenge extends SyncedRecord {
  chapterCode: string;
  topicId: UUID;
  widgetKey: string;
  title: string;
  promptMarkdown: string;
  successConditionMarkdown: string;
  xp: number;
  sourceRefs: SourceRef[];
}

export interface AnswerHelp extends SyncedRecord {
  questionId: UUID;
  title: string;
  examples: string[];
  commonMistakes: string[];
  sourceRefs: SourceRef[];
}

export interface LatexInputExample extends SyncedRecord {
  category:
    | "fraction"
    | "root"
    | "power"
    | "vector"
    | "matrix"
    | "trig"
    | "limit"
    | "derivative"
    | "integral"
    | "complex";
  label: string;
  latex: string;
  renderedHint: string;
}

export interface MultipleChoiceOption {
  id: UUID;
  label: string;
  bodyMarkdown: string;
  bodyLatex?: string;
}

export interface NumericValidationRule {
  kind: "numeric";
  expected: number;
  tolerance: number;
  unit?: string;
}

export interface LatexValidationRule {
  kind: "latex";
  acceptedLatex: string[];
  answerFormat?: "expression" | "interval" | "inequality" | "complex";
  normalizedAnswer?: string;
  requireEquivalentExpression: boolean;
}

export interface MultipleChoiceValidationRule {
  kind: "mcq";
  correctOptionIds: UUID[];
}

export interface VectorValidationRule {
  kind: "vector";
  expected: number[];
  tolerance: number;
}

export interface MatrixValidationRule {
  kind: "matrix";
  expected: number[][];
  tolerance: number;
}

export interface StepValidationRule {
  kind: "step-derivation";
  steps: {
    id: UUID;
    promptMarkdown: string;
    acceptedLatex: string[];
    hintMarkdown?: string;
  }[];
}

export type QuestionValidationRule =
  | NumericValidationRule
  | LatexValidationRule
  | MultipleChoiceValidationRule
  | VectorValidationRule
  | MatrixValidationRule
  | StepValidationRule;

export interface Question extends SyncedRecord {
  topicId: UUID;
  subTopicId: UUID;
  kind: QuestionKind;
  difficulty: Difficulty;
  promptMarkdown: string;
  promptLatex?: string;
  options?: MultipleChoiceOption[];
  validation: QuestionValidationRule;
  hints: string[];
  syntaxHint: string;
  solutionMarkdown: string;
  solutionLatex?: string;
  sourceRefs: SourceRef[];
  tags: string[];
  isExtension: boolean;
}

export interface QuestionGroup extends SyncedRecord {
  chapterCode: string;
  topicId: UUID;
  title: string;
  descriptionMarkdown: string;
  questionIds: UUID[];
  sourceRefs: SourceRef[];
  tags: string[];
}

export interface ContentQualityEntry {
  leafKey: string;
  code: string;
  chapterCode: string;
  sectionCode: string;
  status: ContentQualityStatus;
  questionIds: UUID[];
  questionKinds: QuestionKind[];
  questionCount: number;
  widgetKey: string;
  authoredOverlay?: boolean;
  authoredReview?: string;
  authoredQuestionCount?: number;
  nonMcqCount: number;
  requiredNonMcqCount: number;
  bossEligibleQuestionIds: UUID[];
}

export interface ChapterContentBundle {
  chapter: Chapter;
  topic: Topic;
  subLessons: SubLesson[];
  subTopics: SubTopic[];
  lessonBlocks: LessonBlock[];
  workedExamples: WorkedExample[];
  practiceSets: PracticeSet[];
  questions: Question[];
  questionGroups: QuestionGroup[];
  widgetChallenges: WidgetChallenge[];
  answerHelp: AnswerHelp[];
  latexInputExamples: LatexInputExample[];
  bossFight?: BossFight;
  qualityEntries: ContentQualityEntry[];
}

export interface QuestionAttempt extends SyncedRecord {
  questionId: UUID;
  topicId: UUID;
  subTopicId: UUID;
  result: AttemptResult;
  submittedAnswer: JsonValue;
  attemptNumber: number;
  hintCount: number;
  solutionShown: boolean;
  firstTry: boolean;
  xpAwarded: number;
  startedAt: ISODateString;
  completedAt: ISODateString;
  durationMs: number;
}

export interface TopicProgressSnapshot {
  topicId: UUID;
  masteryPercent: number;
  correctCount: number;
  attemptedCount: number;
  lastStudiedAt?: ISODateString;
}

export interface UserProgress extends SyncedRecord {
  totalXp: number;
  level: number;
  currentStreakDays: number;
  lastStudyDate?: LocalDateString;
  masteredTopicIds: UUID[];
  unlockedTopicIds: UUID[];
  completedQuestionIds: UUID[];
  topicProgress: Record<UUID, TopicProgressSnapshot>;
}

export type XPEventReason =
  | "question-first-try"
  | "question-after-hint"
  | "question-after-solution"
  | "daily-streak-bonus"
  | "achievement";

export interface XPEvent extends SyncedRecord {
  reason: XPEventReason;
  amount: number;
  baseAmount: number;
  multiplier: number;
  difficulty?: Difficulty;
  questionId?: UUID;
  questionAttemptId?: UUID;
  achievementId?: UUID;
  occurredAt: ISODateString;
}

export interface BossFight extends SyncedRecord {
  key: string;
  title: string;
  description: string;
  topicId: UUID;
  questionIds: UUID[];
  timeLimitSeconds: number;
  passingScorePercent: number;
  unlockTopicIds: UUID[];
  sourceRefs: SourceRef[];
}

export interface BossFightAttempt extends SyncedRecord {
  bossFightId: UUID;
  questionIds: UUID[];
  correctQuestionIds: UUID[];
  scorePercent: number;
  passed: boolean;
  startedAt: ISODateString;
  completedAt: ISODateString;
  durationMs: number;
}

export interface SRSCard extends SyncedRecord {
  questionId: UUID;
  topicId: UUID;
  subTopicId: UUID;
  state: SRSCardState;
  dueAt: ISODateString;
  lastReviewedAt?: ISODateString;
  easinessFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  lastGrade?: SRSReviewGrade;
}
