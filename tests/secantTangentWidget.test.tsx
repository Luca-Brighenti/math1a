import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { SecantTangentWidget } from "@/components/widgets/secant-tangent";
import { useGameStore, useProgressStore } from "@/lib/state";

describe("SecantTangentWidget", () => {
  beforeEach(() => {
    useGameStore.getState().resetGameState();
    useProgressStore.getState().resetProgress();
  });

  it("shows the secant geometry and updates the difference quotient from h", () => {
    render(<SecantTangentWidget />);

    expect(
      screen.getByRole("img", {
        name: /Derivative visual for y equals x squared/i
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Secant line")).toBeInTheDocument();
    expect(screen.getByText("Tangent line")).toBeInTheDocument();
    expect(screen.getByText("3.250")).toBeInTheDocument();

    fireEvent.change(screen.getByRole("slider", { name: "h value" }), {
      target: { value: "0.05" }
    });

    expect(screen.getByText("2.050")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Claim 16 insight XP" })).toBeEnabled();
  });
});
