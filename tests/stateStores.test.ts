import { beforeEach, describe, expect, it } from "vitest";
import type { Achievement, BossFightAttempt, XPEvent } from "@/lib/content";
import { V1_STORES, V2_STORES, V3_STORES, V4_STORES } from "@/lib/storage";
import {
  LOCAL_SETTINGS_ID,
  STABLE_INITIAL_TIMESTAMP,
  createDefaultUserProgress
} from "@/lib/state/defaults";
import { createDefaultSettings } from "@/lib/state/settingsStore";
import { useGameStore } from "@/lib/state/gameStore";
import { useProgressStore } from "@/lib/state/progressStore";
import { createProgressBackup, parseProgressBackup } from "@/lib/state/backup";

function makeXpEvent(overrides: Partial<XPEvent> = {}): XPEvent {
  const occurredAt = "2026-05-18T00:00:00.000Z";

  return {
    id: "30000000-0000-4000-8000-000000000001",
    createdAt: occurredAt,
    updatedAt: occurredAt,
    occurredAt,
    reason: "question-first-try",
    amount: 100,
    baseAmount: 100,
    multiplier: 1,
    difficulty: 1,
    questionId: "30000000-0000-4000-8000-000000000002",
    questionAttemptId: "30000000-0000-4000-8000-000000000003",
    ...overrides
  };
}

describe("Stage 1 state stores", () => {
  beforeEach(() => {
    useGameStore.getState().resetGameState();
    useProgressStore.getState().resetProgress();
  });

  it("records XP events in the game store and reconciles totals into progress", () => {
    useGameStore.getState().addXPEvent(makeXpEvent());

    expect(Object.keys(useGameStore.getState().xpEventsById)).toHaveLength(1);
    expect(useProgressStore.getState().progress).toMatchObject({
      totalXp: 100,
      level: 1
    });
  });

  it("does not double-award XP when the same event is replayed", () => {
    const event = makeXpEvent();

    useGameStore.getState().addXPEvent(event);
    useGameStore.getState().addXPEvent(event);

    expect(useProgressStore.getState().progress.totalXp).toBe(100);
  });

  it("keeps settings JSON-shaped and available in the Dexie v1 schema", () => {
    const settings = createDefaultSettings();

    expect(V1_STORES.settings).toBe("id, updatedAt");
    expect(settings).toMatchObject({
      id: LOCAL_SETTINGS_ID,
      createdAt: STABLE_INITIAL_TIMESTAMP,
      updatedAt: STABLE_INITIAL_TIMESTAMP,
      visualStyle: "clean-academic-retro",
      mathInputMode: "latex-with-guidance"
    });
  });

  it("stores boss fight attempts and unlocks follow-on topics when passed", () => {
    const completedAt = "2026-05-18T00:10:00.000Z";
    const attempt: BossFightAttempt = {
      id: "60000000-0000-4000-8000-000000000001",
      bossFightId: "60000000-0000-4000-8000-000000000002",
      questionIds: ["q1"],
      correctQuestionIds: ["q1"],
      scorePercent: 100,
      passed: true,
      startedAt: "2026-05-18T00:00:00.000Z",
      completedAt,
      durationMs: 600000,
      createdAt: "2026-05-18T00:00:00.000Z",
      updatedAt: completedAt
    };

    useGameStore
      .getState()
      .completeBossFightAttempt(attempt, ["60000000-0000-4000-8000-000000000003"]);

    expect(Object.keys(useGameStore.getState().bossFightAttemptsById)).toHaveLength(1);
    expect(useProgressStore.getState().progress.unlockedTopicIds).toContain(
      "60000000-0000-4000-8000-000000000003"
    );
    expect(V2_STORES.bossFightAttempts).toContain("bossFightId");
  });

  it("round-trips local progress backups and exposes full-course Dexie stores", () => {
    const progress = createDefaultUserProgress("2026-05-18T00:00:00.000Z");
    const xpEvent = makeXpEvent();
    const achievement: Achievement = {
      id: "70000000-0000-4000-8000-000000000001",
      createdAt: "2026-05-18T00:00:00.000Z",
      updatedAt: "2026-05-18T00:00:00.000Z",
      key: "backup-test",
      title: "Backup Test",
      description: "Round-trip fixture.",
      criteria: [{ kind: "xp-total", target: 1 }],
      state: "locked",
      progress: 0,
      xpReward: 0
    };
    const backup = createProgressBackup({
      schemaVersion: 1,
      exportedAt: "2026-05-18T00:00:00.000Z",
      activeProfileId: "student-a",
      progress,
      attempts: [],
      srsCards: [],
      xpEvents: [xpEvent],
      achievements: [achievement],
      bossFightAttempts: []
    });

    expect(parseProgressBackup(backup)).toMatchObject({
      activeProfileId: "student-a",
      progress,
      xpEvents: [xpEvent],
      achievements: [achievement]
    });
    expect(V3_STORES.chapters).toContain("code");
    expect(V3_STORES.lessonBlocks).toContain("inventoryCode");
    expect(V3_STORES.practiceSets).toContain("subTopicId");
    expect(V4_STORES.questionGroups).toContain("chapterCode");
    expect(V4_STORES.widgetChallenges).toContain("widgetKey");
    expect(V4_STORES.answerHelp).toContain("questionId");
    expect(V4_STORES.latexInputExamples).toContain("category");
  });

  it("accepts older backups that do not include SRS cards", () => {
    const progress = createDefaultUserProgress("2026-05-18T00:00:00.000Z");
    const backup = JSON.stringify({
      schemaVersion: 1,
      exportedAt: "2026-05-18T00:00:00.000Z",
      activeProfileId: "student-a",
      progress,
      attempts: [],
      xpEvents: [],
      achievements: [],
      bossFightAttempts: []
    });

    expect(parseProgressBackup(backup).srsCards).toEqual([]);
  });
});
