import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  A1DistanceSim,
  A1LinesSim,
  A1ScalarVectorSim,
  A1SpanSim,
  A1VectorArithmeticSim,
  A2CrossProductSim,
  A2DotProductSim,
  A2LengthSim,
  A2PlaneSim,
  A2ProjectionSim,
  A2TripleProductSim,
  A3ArgandSim,
  A3ArithmeticSim,
  A3BinomialSim,
  A3ConjugateSim,
  A3InductionSim,
  A3IntroSim,
  A3LociSim,
  A3NumberSystemsSim,
  A3PolarSim,
  A3PowersSim,
  A3RootsSim,
  A3TrigSim,
  A4ApplicationSim,
  A4GaussianSim,
  A4GeneralSolutionSim,
  A4HomogeneousSim,
  A4MatrixNotationSim,
  A4RowOpsSim,
  A4SolubilitySim,
  A4TwoLineSystemSim,
  A5DeterminantSim,
  A5InverseSim,
  A5MultiplySim,
  A5TransposeSim
} from "@/components/widgets/algebra-sims";

// Smoke test: every bespoke simulator mounts and draws its interactive SVG
// without throwing (catches transform/geometry runtime errors).
const SIMS: Array<[string, () => React.JSX.Element]> = [
  ["A1ScalarVectorSim", A1ScalarVectorSim],
  ["A1VectorArithmeticSim", A1VectorArithmeticSim],
  ["A1DistanceSim", A1DistanceSim],
  ["A1LinesSim", A1LinesSim],
  ["A1SpanSim", A1SpanSim],
  ["A2LengthSim", A2LengthSim],
  ["A2DotProductSim", A2DotProductSim],
  ["A2ProjectionSim", A2ProjectionSim],
  ["A2CrossProductSim", A2CrossProductSim],
  ["A2TripleProductSim", A2TripleProductSim],
  ["A2PlaneSim", A2PlaneSim],
  ["A3NumberSystemsSim", A3NumberSystemsSim],
  ["A3IntroSim", A3IntroSim],
  ["A3ArithmeticSim", A3ArithmeticSim],
  ["A3ConjugateSim", A3ConjugateSim],
  ["A3ArgandSim", A3ArgandSim],
  ["A3PolarSim", A3PolarSim],
  ["A3PowersSim", A3PowersSim],
  ["A3TrigSim", A3TrigSim],
  ["A3LociSim", A3LociSim],
  ["A3RootsSim", A3RootsSim],
  ["A3InductionSim", A3InductionSim],
  ["A3BinomialSim", A3BinomialSim],
  ["A4TwoLineSystemSim", A4TwoLineSystemSim],
  ["A4MatrixNotationSim", A4MatrixNotationSim],
  ["A4RowOpsSim", A4RowOpsSim],
  ["A4GaussianSim", A4GaussianSim],
  ["A4SolubilitySim", A4SolubilitySim],
  ["A4GeneralSolutionSim", A4GeneralSolutionSim],
  ["A4HomogeneousSim", A4HomogeneousSim],
  ["A4ApplicationSim", A4ApplicationSim],
  ["A5MultiplySim", A5MultiplySim],
  ["A5TransposeSim", A5TransposeSim],
  ["A5InverseSim", A5InverseSim],
  ["A5DeterminantSim", A5DeterminantSim]
];

describe("algebra simulators", () => {
  it.each(SIMS)("%s mounts and renders content without throwing", (_name, Sim) => {
    const { container, unmount } = render(<Sim />);
    expect(container.firstElementChild).not.toBeNull();
    unmount();
  });
});
