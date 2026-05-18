import { beforeEach, describe, expect, it } from "vitest";
import type { BossFightAttempt, XPEvent } from "@/lib/content";
import { V1_STORES, V2_STORES } from "@/lib/storage";
import { LOCAL_SETTINGS_ID, STABLE_INITIAL_TIMESTAMP } from "@/lib/state/defaults";
import { createDefaultSettings } from "@/lib/state/settingsStore";
import { useGameStore } from "@/lib/state/gameStore";
import { useProgressStore } from "@/lib/state/progressStore";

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
});
