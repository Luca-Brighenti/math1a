import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  RevisionAreaVolumeSimulator,
  RevisionBinomialTheoremSimulator,
  RevisionDifferentiationSimulator,
  RevisionFunctionsSimulator,
  RevisionInequalitySimulator,
  RevisionIntegrationSimulator,
  RevisionLogarithmsSimulator,
  RevisionRationalLimitSimulator,
  RevisionRemainderTheoremSimulator,
  RevisionStationaryPointsSimulator,
  RevisionSubstitutionSimulator,
  RevisionTangentNormalSimulator,
  RevisionTrigSimulator
} from "@/components/widgets/revision-lesson-simulators";
import { useGameStore, useProgressStore } from "@/lib/state";

const REVISION_SIMULATORS = [
  {
    Component: RevisionInequalitySimulator,
    slider: "Anchor a",
    title: "R1.1 Inequality Simulator",
    value: "-1"
  },
  {
    Component: RevisionTrigSimulator,
    slider: "Angle θ (degrees)",
    title: "R1.2 Trigonometry Simulator",
    value: "60"
  },
  {
    Component: RevisionFunctionsSimulator,
    slider: "Input x",
    title: "R1.3 Function Domain and Composition Simulator",
    value: "0"
  },
  {
    Component: RevisionRationalLimitSimulator,
    slider: "Input x",
    title: "R1.4 Rational Limit Simulator",
    value: "1.95"
  },
  {
    Component: RevisionDifferentiationSimulator,
    slider: "Step h",
    title: "R1.5 Differentiation Rule Simulator",
    value: "0.05"
  },
  {
    Component: RevisionTangentNormalSimulator,
    slider: "Contact x value",
    title: "R1.6 Tangent and Normal Simulator",
    value: "1"
  },
  {
    Component: RevisionStationaryPointsSimulator,
    slider: "x value",
    title: "R1.7 Stationary Point Classifier",
    value: "2"
  },
  {
    Component: RevisionIntegrationSimulator,
    slider: "Constant C",
    title: "R1.8 Antiderivative Constant Simulator",
    value: "-3"
  },
  {
    Component: RevisionSubstitutionSimulator,
    slider: "x value",
    title: "R1.9 Substitution Simulator",
    value: "1"
  },
  {
    Component: RevisionAreaVolumeSimulator,
    slider: "Strip count",
    title: "R1.9 Area and Volume Simulator",
    value: "16"
  },
  {
    Component: RevisionLogarithmsSimulator,
    slider: "Power on 2",
    title: "R1.10 Logarithm Inverse Simulator",
    value: "3"
  },
  {
    Component: RevisionRemainderTheoremSimulator,
    slider: "a in divisor x-a",
    title: "R1.11 Remainder Theorem Simulator",
    value: "2"
  },
  {
    Component: RevisionBinomialTheoremSimulator,
    slider: "Power n",
    title: "R1.12 Binomial Theorem Simulator",
    value: "5"
  }
] as const;

describe("revision lesson simulators", () => {
  beforeEach(() => {
    useGameStore.getState().resetGameState();
    useProgressStore.getState().resetProgress();
  });

  it.each(REVISION_SIMULATORS)(
    "renders and updates $title",
    ({ Component, slider, title, value }) => {
      render(<Component />);

      expect(screen.getByText(title)).toBeInTheDocument();
      expect(screen.getByText("Live rule")).toBeInTheDocument();

      const sliderInput = screen.getByRole("slider", { name: slider });
      expect(sliderInput).toBeInTheDocument();

      fireEvent.change(sliderInput, { target: { value } });
      expect(sliderInput).toHaveValue(value);
    }
  );

  it("lets the remainder simulator test a different factor without crashing", () => {
    render(<RevisionRemainderTheoremSimulator />);

    fireEvent.click(screen.getByRole("button", { name: "Test factor x - 1" }));

    expect(screen.getByRole("slider", { name: "a in divisor x-a" })).toHaveValue("1");
    expect(screen.getByText(/is a factor/i)).toBeInTheDocument();
  });
});
