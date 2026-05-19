import type {
  Achievement,
  BossFightAttempt,
  QuestionAttempt,
  SRSCard,
  UserProgress,
  XPEvent
} from "@/lib/content";

export interface ProgressBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  activeProfileId: string;
  progress: UserProgress;
  attempts: QuestionAttempt[];
  srsCards: SRSCard[];
  xpEvents: XPEvent[];
  achievements: Achievement[];
  bossFightAttempts: BossFightAttempt[];
}

export function createProgressBackup(payload: ProgressBackupPayload) {
  return JSON.stringify(payload, null, 2);
}

export function parseProgressBackup(value: string): ProgressBackupPayload {
  const parsed = JSON.parse(value) as Partial<ProgressBackupPayload>;

  if (
    parsed.schemaVersion !== 1 ||
    typeof parsed.exportedAt !== "string" ||
    typeof parsed.activeProfileId !== "string" ||
    !parsed.progress ||
    !Array.isArray(parsed.attempts) ||
    !Array.isArray(parsed.xpEvents) ||
    !Array.isArray(parsed.achievements) ||
    !Array.isArray(parsed.bossFightAttempts)
  ) {
    throw new Error("Invalid MATH1A progress backup.");
  }

  return {
    ...(parsed as ProgressBackupPayload),
    srsCards: Array.isArray(parsed.srsCards) ? parsed.srsCards : []
  };
}

export function makeProfileStorageKey(profileId: string) {
  return `math1a-study-quest:profile:${profileId}`;
}
