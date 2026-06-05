import type {
  BossFightAttempt,
  QuestionAttempt,
  SRSCard,
  UserProgress,
  XPEvent
} from "@/lib/content/types";
import { getMath1ADatabase } from "@/lib/storage";

export interface ProgressPersistenceSnapshot {
  progress: UserProgress;
  attemptsById: Record<string, QuestionAttempt>;
  srsCardsById: Record<string, SRSCard>;
}

export interface GamePersistenceSnapshot {
  xpEventsById: Record<string, XPEvent>;
  bossFightAttemptsById: Record<string, BossFightAttempt>;
}

let progressPersistQueue = Promise.resolve();
let gamePersistQueue = Promise.resolve();

const persistError = (scope: string, error: unknown) => {
  if (process.env.NODE_ENV !== "test") {
    console.error(`Failed to persist ${scope}`, error);
  }
};

export const loadProgressSnapshot =
  async (): Promise<ProgressPersistenceSnapshot | null> => {
    const db = getMath1ADatabase();
    if (!db) {
      return null;
    }

    const [progress, attempts, srsCards] = await Promise.all([
      db.userProgress.limit(1).first(),
      db.questionAttempts.toArray(),
      db.srsCards.toArray()
    ]);

    if (!progress) {
      return null;
    }

    return {
      progress,
      attemptsById: Object.fromEntries(
        attempts.map((attempt) => [attempt.id, attempt])
      ),
      srsCardsById: Object.fromEntries(srsCards.map((card) => [card.id, card]))
    };
  };

export const persistProgressSnapshot = (snapshot: ProgressPersistenceSnapshot) => {
  const db = getMath1ADatabase();
  if (!db) {
    return;
  }

  progressPersistQueue = progressPersistQueue
    .then(() => replaceProgressTables(snapshot))
    .catch((error: unknown) => persistError("progress state", error));
};

export const loadGameSnapshot = async (): Promise<GamePersistenceSnapshot | null> => {
  const db = getMath1ADatabase();
  if (!db) {
    return null;
  }

  const [xpEvents, bossFightAttempts] = await Promise.all([
    db.xpEvents.toArray(),
    db.bossFightAttempts.toArray()
  ]);

  return {
    xpEventsById: Object.fromEntries(xpEvents.map((event) => [event.id, event])),
    bossFightAttemptsById: Object.fromEntries(
      bossFightAttempts.map((attempt) => [attempt.id, attempt])
    )
  };
};

export const persistGameSnapshot = (snapshot: GamePersistenceSnapshot) => {
  const db = getMath1ADatabase();
  if (!db) {
    return;
  }

  gamePersistQueue = gamePersistQueue
    .then(() => replaceGameTables(snapshot))
    .catch((error: unknown) => persistError("game state", error));
};

async function replaceProgressTables(snapshot: ProgressPersistenceSnapshot) {
  const db = getMath1ADatabase();
  if (!db) {
    return;
  }

  await db.transaction(
    "rw",
    db.userProgress,
    db.questionAttempts,
    db.srsCards,
    async () => {
      await db.userProgress.clear();
      await db.userProgress.put(snapshot.progress);

      await db.questionAttempts.clear();
      const attempts = Object.values(snapshot.attemptsById);
      if (attempts.length > 0) {
        await db.questionAttempts.bulkPut(attempts);
      }

      await db.srsCards.clear();
      const srsCards = Object.values(snapshot.srsCardsById);
      if (srsCards.length > 0) {
        await db.srsCards.bulkPut(srsCards);
      }
    }
  );
}

async function replaceGameTables(snapshot: GamePersistenceSnapshot) {
  const db = getMath1ADatabase();
  if (!db) {
    return;
  }

  await db.transaction("rw", db.xpEvents, db.bossFightAttempts, async () => {
    await db.xpEvents.clear();
    const xpEvents = Object.values(snapshot.xpEventsById);
    if (xpEvents.length > 0) {
      await db.xpEvents.bulkPut(xpEvents);
    }

    await db.bossFightAttempts.clear();
    const bossFightAttempts = Object.values(snapshot.bossFightAttemptsById);
    if (bossFightAttempts.length > 0) {
      await db.bossFightAttempts.bulkPut(bossFightAttempts);
    }
  });
}
