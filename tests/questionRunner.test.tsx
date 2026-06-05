import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { QuestionRunner } from "@/components/widgets/question-runner";
import type { Question } from "@/lib/content";
import { stage2Questions } from "@/lib/content/stage2Demo";
import { useGameStore, useProgressStore } from "@/lib/state";

function getQuestion(index: number) {
  const question = stage2Questions[index];
  if (!question) {
    throw new Error(`Missing Stage 2 question at index ${index}.`);
  }

  return question;
}

describe("QuestionRunner", () => {
  beforeEach(() => {
    useGameStore.getState().resetGameState();
    useProgressStore.getState().resetProgress();
  });

  it("validates an answer and awards XP through the stores", async () => {
    const user = userEvent.setup();
    render(<QuestionRunner question={getQuestion(1)} />);

    await user.type(screen.getByLabelText("Numeric answer"), "5");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(
      await screen.findByText(/Nice - that is the right idea\. \+12 XP/)
    ).toBeInTheDocument();
    expect(useProgressStore.getState().progress.totalXp).toBe(12);
    expect(Object.keys(useGameStore.getState().xpEventsById)).toHaveLength(1);
    expect(Object.keys(useProgressStore.getState().srsCardsById)).toHaveLength(1);
    expect(screen.getByRole("button", { name: /submit/i })).toBeDisabled();
  });

  it("renders step-derivation inputs and validates the answer map", async () => {
    const user = userEvent.setup();
    const question: Question = {
      id: "90000000-0000-4000-8000-000000000001",
      createdAt: "2026-05-18T00:00:00.000Z",
      updatedAt: "2026-05-18T00:00:00.000Z",
      topicId: "90000000-0000-4000-8000-000000000002",
      subTopicId: "90000000-0000-4000-8000-000000000003",
      kind: "step-derivation",
      difficulty: 2,
      promptMarkdown: "Complete the derivative proof.",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "90000000-0000-4000-8000-000000000004",
            promptMarkdown: "Differentiate x^2.",
            acceptedLatex: ["2x"]
          }
        ]
      },
      hints: ["Use the power rule."],
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x).",
      solutionMarkdown: "The derivative is 2x.",
      sourceRefs: [{ sourceId: "test", sourceFile: "test" }],
      tags: ["step-test"],
      isExtension: false
    };

    render(<QuestionRunner question={question} />);

    await user.type(screen.getByLabelText("Derivation step 1"), "2x");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(
      await screen.findByText(/Nice - that is the right idea\. \+24 XP/)
    ).toBeInTheDocument();
  });

  it("reveals step-specific hints after two misses", async () => {
    const user = userEvent.setup();
    const question: Question = {
      id: "90000000-0000-4000-8000-000000000011",
      createdAt: "2026-05-18T00:00:00.000Z",
      updatedAt: "2026-05-18T00:00:00.000Z",
      topicId: "90000000-0000-4000-8000-000000000012",
      subTopicId: "90000000-0000-4000-8000-000000000013",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "Complete the derivative proof.",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "90000000-0000-4000-8000-000000000014",
            promptMarkdown: "Differentiate x^2.",
            acceptedLatex: ["2x"],
            hintMarkdown: "Use the power rule."
          }
        ]
      },
      hints: [],
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x).",
      solutionMarkdown: "The derivative is 2x.",
      sourceRefs: [{ sourceId: "test", sourceFile: "test" }],
      tags: ["step-test"],
      isExtension: false
    };

    render(<QuestionRunner question={question} />);

    await user.type(screen.getByLabelText("Derivation step 1"), "x");
    await user.click(screen.getByRole("button", { name: /submit/i }));
    await screen.findByText(/At least one derivation step needs revision/);
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(await screen.findByText(/Hint after 2 misses/)).toBeInTheDocument();
    expect(screen.getAllByText(/Use the power rule/).length).toBeGreaterThan(0);
  });
});
