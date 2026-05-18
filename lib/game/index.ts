export {
  AFTER_HINT_XP_MULTIPLIER,
  AFTER_SOLUTION_XP,
  FIRST_TRY_XP_MULTIPLIER,
  MAX_STREAK_BONUS_DAYS,
  STREAK_BONUS_PER_DAY,
  calculateLevelFromTotalXp,
  calculateNextStreakDays,
  calculateQuestionBaseXp,
  calculateQuestionXpAward,
  calculateStreakMultiplier,
  getLevelProgress,
  getQuestionXpReason,
  levelThreshold,
  toLocalDateString
} from "./xp";
export {
  achievementCatalog,
  completedWidgetIdsFromXpEvents,
  evaluateAchievements
} from "./achievements";
export { scoreBossFight } from "./bossFights";
export {
  fullCourseBossFights as bossFights,
  fullCourseQuestions as bossFightQuestions
} from "@/lib/content";
export {
  buildDailyWarmupPlan,
  pickUnsolvedQuestionFromMasteredTopic
} from "./dailyWarmup";
export type { AchievementEvaluationContext } from "./achievements";
export type { DailyWarmupPlan } from "./dailyWarmup";
export type { LevelProgress, QuestionXpAward, QuestionXpInput } from "./xp";
