import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BossFightArena } from "@/components/game/boss-fight-arena";
import type { JsonValue, Question } from "@/lib/content";
import { bossFightQuestions, bossFights } from "@/lib/game";
import { useGameStore, useProgressStore } from "@/lib/state";

const questionById = new Map(
  bossFightQuestions.map((question) => [question.id, question])
);

describe("BossFightArena", () => {
  beforeEach(() => {
    useGameStore.getState().resetGameState();
    useProgressStore.getState().resetProgress();
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.endsWith("/content/bossFights.json")) {
          return { ok: true, json: async () => bossFights };
        }
        if (url.endsWith("/content/questions.json")) {
          return { ok: true, json: async () => bossFightQuestions };
        }

        return { ok: false, status: 404, json: async () => null };
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("warns before submitting unanswered questions and then shows review", async () => {
    const user = userEvent.setup();
    render(<BossFightArena />);

    await user.click(await screen.findByRole("button", { name: "Start" }));
    await user.click(screen.getByRole("button", { name: "Submit boss fight" }));

    expect(await screen.findByText(/10 questions unanswered/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Submit boss fight" }));

    expect(await screen.findByText(/Score 0% - retry anytime/)).toBeInTheDocument();
    expect(screen.getByText(/Question 1: needs review/)).toBeInTheDocument();
    expect(screen.getAllByText("Worked solution").length).toBeGreaterThan(0);
  });

  it("passes a completed fight and awards pass XP only once", async () => {
    const user = userEvent.setup();
    render(<BossFightArena />);

    await completeActiveFight(user);
    expect(await screen.findByText(/Score 100% - passed/)).toBeInTheDocument();
    expect(useProgressStore.getState().progress.totalXp).toBe(50);

    await user.click(screen.getByRole("button", { name: "Start" }));
    await completeActiveFight(user);
    expect(await screen.findByText(/Score 100% - passed/)).toBeInTheDocument();
    expect(useProgressStore.getState().progress.totalXp).toBe(50);
  });
});

async function completeActiveFight(user: ReturnType<typeof userEvent.setup>) {
  const fight = bossFights[0];
  if (!fight) {
    throw new Error("Expected at least one boss fight.");
  }

  const questions = fight.questionIds.map((questionId) => {
    const question = questionById.get(questionId);
    if (!question) {
      throw new Error(`Missing boss question ${questionId}.`);
    }
    return question;
  });

  if (!screen.queryByText("No hints or solutions during boss fights.")) {
    await user.click(await screen.findByRole("button", { name: "Start" }));
  }

  for (const [index, question] of questions.entries()) {
    await answerQuestion(user, question, index + 1);
  }

  await user.click(screen.getByRole("button", { name: "Submit boss fight" }));
}

async function answerQuestion(
  user: ReturnType<typeof userEvent.setup>,
  question: Question,
  questionNumber: number
) {
  const answer = expectedAnswer(question);
  const labelPrefix = `Boss fight answer ${questionNumber}`;

  if (question.kind === "mcq") {
    const option = question.options?.find((candidate) => candidate.id === answer);
    if (!option) {
      throw new Error(`Missing MCQ option for ${question.id}.`);
    }

    const input = document.querySelector<HTMLInputElement>(
      `input[name="${question.id}"][value="${option.id}"]`
    );
    if (!input) {
      throw new Error(`Missing MCQ input for ${question.id}.`);
    }

    await user.click(input);
    return;
  }

  const label =
    question.kind === "numeric"
      ? `${labelPrefix} numeric answer`
      : question.kind === "vector"
        ? `${labelPrefix} vector answer`
        : question.kind === "matrix"
          ? `${labelPrefix} matrix answer`
          : question.kind === "free-form-latex"
            ? `${labelPrefix} math input answer`
            : `${labelPrefix} derivation step 1`;
  const input = screen.getByLabelText(label);
  fireEvent.change(input, { target: { value: String(answer) } });
}

function expectedAnswer(question: Question): JsonValue {
  const validation = question.validation;
  switch (validation.kind) {
    case "numeric":
      return String(validation.expected);
    case "latex":
      return validation.acceptedLatex[0] ?? "";
    case "vector":
      return validation.expected.join(",");
    case "matrix":
      return validation.expected.map((row) => row.join(",")).join(";");
    case "mcq":
      return validation.correctOptionIds[0] ?? "";
    case "step-derivation":
      return validation.steps[0]?.acceptedLatex[0] ?? "";
  }
}
