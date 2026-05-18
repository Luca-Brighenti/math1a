import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { QuestionRunner } from "@/components/widgets/question-runner";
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

    expect(await screen.findByText(/Correct\. \+10 XP/)).toBeInTheDocument();
    expect(useProgressStore.getState().progress.totalXp).toBe(10);
    expect(Object.keys(useGameStore.getState().xpEventsById)).toHaveLength(1);
  });
});
