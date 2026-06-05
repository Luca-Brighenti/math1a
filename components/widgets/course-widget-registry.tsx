"use client";

import dynamic from "next/dynamic";
import * as React from "react";

type WidgetStrand = "Algebra" | "Calculus" | "Revision";
type WidgetKind =
  | "bespoke"
  | "maple-sandbox"
  | "revision-gauntlet"
  | "no-widget-needed";

export type CourseWidgetKey =
  | "a1-distance"
  | "a1-lines"
  | "a1-scalar-vector"
  | "a1-span"
  | "a1-vector-arithmetic"
  | "a2-cross-product"
  | "a2-dot-product"
  | "a2-length"
  | "a2-plane"
  | "a2-projection"
  | "a2-triple-product"
  | "a3-argand"
  | "a3-arithmetic"
  | "a3-binomial"
  | "a3-conjugate"
  | "a3-induction"
  | "a3-intro"
  | "a3-loci"
  | "a3-number-systems"
  | "a3-polar"
  | "a3-powers"
  | "a3-roots"
  | "a3-trig"
  | "a4-application"
  | "a4-gaussian"
  | "a4-general-solution"
  | "a4-homogeneous"
  | "a4-matrix-notation"
  | "a4-row-ops"
  | "a4-solubility"
  | "a4-two-line-system"
  | "a5-determinant"
  | "a5-inverse"
  | "a5-multiply"
  | "a5-transpose"
  | "c1-absolute-value"
  | "c1-continuity"
  | "c1-function-test"
  | "c1-implicit"
  | "c1-inequalities"
  | "c1-intervals"
  | "c1-rational"
  | "c1-transform"
  | "c1-trig"
  | "c2-epsilon-delta"
  | "c2-epsilon-m"
  | "c2-limit-infinity"
  | "c2-limit-laws"
  | "c2-limit-point"
  | "c3-combining"
  | "c3-extreme-value"
  | "c3-interval-continuity"
  | "c3-ivt"
  | "c4-implicit-diff"
  | "c4-linear-approx"
  | "c4-product-rule-proof"
  | "c4-rates"
  | "c4-rules"
  | "c4-secant-tangent"
  | "c4-split"
  | "c4-stationary"
  | "c5-antiderivative"
  | "c5-concavity"
  | "c5-counting-zeros"
  | "c5-critical-points"
  | "c5-error-bound"
  | "c5-lhopital"
  | "c5-mvt"
  | "c5-mvt-inequality"
  | "c5-mvt-proof"
  | "c5-sign-derivative"
  | "c6-inverse-reflection"
  | "c6-inverse-theorem"
  | "c6-inverse-trig"
  | "c6-one-to-one"
  | "c6-solving-inverse"
  | "c7-cartesian"
  | "c7-parametric"
  | "c7-polar"
  | "c8-additivity"
  | "c8-by-parts"
  | "c8-comparison"
  | "c8-darboux"
  | "c8-ftc1"
  | "c8-ftc2"
  | "c8-improper"
  | "c8-indefinite"
  | "c8-integral-function"
  | "c8-riemann"
  | "c8-signed-area"
  | "c8-substitution"
  | "c9-exponential"
  | "c9-indeterminate"
  | "c9-integration-ln"
  | "c9-log-diff"
  | "c9-natural-log"
  | "c9-other-bases"
  | "c9-powers-logs"
  | "c10-catenary"
  | "c10-comparison"
  | "c10-derivative"
  | "c10-identity"
  | "c10-integration"
  | "c10-inverse"
  | "c10-other"
  | "c10-sinh-cosh"
  | "active-recall"
  | "complex"
  | "complex-roots-loci"
  | "continuity-ivt"
  | "curve-sketching"
  | "function-inequality-refresher"
  | "hyperbolic"
  | "implicit"
  | "implicit-differentiation"
  | "integration-technique"
  | "inverse-function"
  | "limit-explorer"
  | "limits"
  | "line-plane-explorer"
  | "log-exp"
  | "maple-sandbox"
  | "matrix"
  | "matrix-inverse-determinant"
  | "mvt-optimization"
  | "number-line-interval"
  | "parameter-gaussian-trainer"
  | "point-plane-distance"
  | "proof-step-fill"
  | "rates"
  | "related-rates"
  | "revision-gauntlet"
  | "revision-area-volume-simulator"
  | "revision-binomial-theorem-simulator"
  | "revision-differentiation-simulator"
  | "revision-functions-simulator"
  | "revision-inequality-simulator"
  | "revision-integration-simulator"
  | "revision-logarithms-simulator"
  | "revision-rational-limit-simulator"
  | "revision-remainder-theorem-simulator"
  | "revision-stationary-points-simulator"
  | "revision-substitution-simulator"
  | "revision-tangent-normal-simulator"
  | "revision-trig-simulator"
  | "riemann"
  | "riemann-sum"
  | "scalar-triple-volume"
  | "secant"
  | "secant-tangent"
  | "systems"
  | "unit-circle"
  | "vectors";

interface CourseWidgetDefinition {
  key: CourseWidgetKey;
  kind: WidgetKind;
  label: string;
  noWidgetReason?: string;
  render: () => React.ReactNode;
  strand: WidgetStrand;
}

function LoadingWidget() {
  return (
    <div className="flex min-h-[260px] items-center justify-center rounded-lg border border-border bg-white/82 p-4 text-sm text-muted-foreground">
      Loading widget...
    </div>
  );
}

const A1ScalarVectorSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A1ScalarVectorSim),
  { loading: LoadingWidget, ssr: false }
);
const A1VectorArithmeticSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A1VectorArithmeticSim),
  { loading: LoadingWidget, ssr: false }
);
const A1DistanceSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A1DistanceSim),
  { loading: LoadingWidget, ssr: false }
);
const A1LinesSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A1LinesSim),
  { loading: LoadingWidget, ssr: false }
);
const A1SpanSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A1SpanSim),
  { loading: LoadingWidget, ssr: false }
);
const A2LengthSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A2LengthSim),
  { loading: LoadingWidget, ssr: false }
);
const A2DotProductSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A2DotProductSim),
  { loading: LoadingWidget, ssr: false }
);
const A2ProjectionSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A2ProjectionSim),
  { loading: LoadingWidget, ssr: false }
);
const A2CrossProductSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A2CrossProductSim),
  { loading: LoadingWidget, ssr: false }
);
const A2TripleProductSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A2TripleProductSim),
  { loading: LoadingWidget, ssr: false }
);
const A2PlaneSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A2PlaneSim),
  { loading: LoadingWidget, ssr: false }
);
const A3NumberSystemsSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3NumberSystemsSim),
  { loading: LoadingWidget, ssr: false }
);
const A3IntroSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3IntroSim),
  { loading: LoadingWidget, ssr: false }
);
const A3ArithmeticSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3ArithmeticSim),
  { loading: LoadingWidget, ssr: false }
);
const A3ConjugateSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3ConjugateSim),
  { loading: LoadingWidget, ssr: false }
);
const A3ArgandSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3ArgandSim),
  { loading: LoadingWidget, ssr: false }
);
const A3PolarSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3PolarSim),
  { loading: LoadingWidget, ssr: false }
);
const A3PowersSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3PowersSim),
  { loading: LoadingWidget, ssr: false }
);
const A3TrigSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3TrigSim),
  { loading: LoadingWidget, ssr: false }
);
const A3LociSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3LociSim),
  { loading: LoadingWidget, ssr: false }
);
const A3RootsSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3RootsSim),
  { loading: LoadingWidget, ssr: false }
);
const A3InductionSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3InductionSim),
  { loading: LoadingWidget, ssr: false }
);
const A3BinomialSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A3BinomialSim),
  { loading: LoadingWidget, ssr: false }
);
const A4TwoLineSystemSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4TwoLineSystemSim),
  { loading: LoadingWidget, ssr: false }
);
const A4MatrixNotationSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4MatrixNotationSim),
  { loading: LoadingWidget, ssr: false }
);
const A4RowOpsSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4RowOpsSim),
  { loading: LoadingWidget, ssr: false }
);
const A4GaussianSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4GaussianSim),
  { loading: LoadingWidget, ssr: false }
);
const A4SolubilitySim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4SolubilitySim),
  { loading: LoadingWidget, ssr: false }
);
const A4GeneralSolutionSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4GeneralSolutionSim),
  { loading: LoadingWidget, ssr: false }
);
const A4HomogeneousSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4HomogeneousSim),
  { loading: LoadingWidget, ssr: false }
);
const A4ApplicationSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A4ApplicationSim),
  { loading: LoadingWidget, ssr: false }
);
const A5MultiplySim = dynamic(
  () => import("./algebra-sims").then((module) => module.A5MultiplySim),
  { loading: LoadingWidget, ssr: false }
);
const A5TransposeSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A5TransposeSim),
  { loading: LoadingWidget, ssr: false }
);
const A5InverseSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A5InverseSim),
  { loading: LoadingWidget, ssr: false }
);
const A5DeterminantSim = dynamic(
  () => import("./algebra-sims").then((module) => module.A5DeterminantSim),
  { loading: LoadingWidget, ssr: false }
);
const C1IntervalSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1IntervalSim),
  { loading: LoadingWidget, ssr: false }
);
const C1InequalitySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1InequalitySim),
  { loading: LoadingWidget, ssr: false }
);
const C1AbsoluteValueSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1AbsoluteValueSim),
  { loading: LoadingWidget, ssr: false }
);
const C1FunctionTestSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1FunctionTestSim),
  { loading: LoadingWidget, ssr: false }
);
const C1RationalSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1RationalSim),
  { loading: LoadingWidget, ssr: false }
);
const C1TrigSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1TrigSim),
  { loading: LoadingWidget, ssr: false }
);
const C1TransformSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1TransformSim),
  { loading: LoadingWidget, ssr: false }
);
const C1ImplicitSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1ImplicitSim),
  { loading: LoadingWidget, ssr: false }
);
const C1ContinuitySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C1ContinuitySim),
  { loading: LoadingWidget, ssr: false }
);
const C2LimitAtInfinitySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C2LimitAtInfinitySim),
  { loading: LoadingWidget, ssr: false }
);
const C2EpsilonMSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C2EpsilonMSim),
  { loading: LoadingWidget, ssr: false }
);
const C2EpsilonDeltaSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C2EpsilonDeltaSim),
  { loading: LoadingWidget, ssr: false }
);
const C2LimitLawsSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C2LimitLawsSim),
  { loading: LoadingWidget, ssr: false }
);
const C2LimitAtPointSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C2LimitAtPointSim),
  { loading: LoadingWidget, ssr: false }
);
const C3CombiningSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C3CombiningSim),
  { loading: LoadingWidget, ssr: false }
);
const C3IntervalContinuitySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C3IntervalContinuitySim),
  { loading: LoadingWidget, ssr: false }
);
const C3IvtSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C3IvtSim),
  { loading: LoadingWidget, ssr: false }
);
const C3ExtremeValueSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C3ExtremeValueSim),
  { loading: LoadingWidget, ssr: false }
);
const C4SecantTangentSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4SecantTangentSim),
  { loading: LoadingWidget, ssr: false }
);
const C4RulesSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4RulesSim),
  { loading: LoadingWidget, ssr: false }
);
const C4ProductRuleProofSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4ProductRuleProofSim),
  { loading: LoadingWidget, ssr: false }
);
const C4ImplicitSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4ImplicitSim),
  { loading: LoadingWidget, ssr: false }
);
const C4SplitSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4SplitSim),
  { loading: LoadingWidget, ssr: false }
);
const C4LinearApproxSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4LinearApproxSim),
  { loading: LoadingWidget, ssr: false }
);
const C4RatesSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4RatesSim),
  { loading: LoadingWidget, ssr: false }
);
const C4StationarySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C4StationarySim),
  { loading: LoadingWidget, ssr: false }
);
const C5MvtSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5MvtSim),
  { loading: LoadingWidget, ssr: false }
);
const C5MvtProofSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5MvtProofSim),
  { loading: LoadingWidget, ssr: false }
);
const C5InequalitySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5InequalitySim),
  { loading: LoadingWidget, ssr: false }
);
const C5ErrorBoundSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5ErrorBoundSim),
  { loading: LoadingWidget, ssr: false }
);
const C5SignSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5SignSim),
  { loading: LoadingWidget, ssr: false }
);
const C5ConcavitySim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5ConcavitySim),
  { loading: LoadingWidget, ssr: false }
);
const C5CriticalSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5CriticalSim),
  { loading: LoadingWidget, ssr: false }
);
const C5CountingZerosSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5CountingZerosSim),
  { loading: LoadingWidget, ssr: false }
);
const C5AntiderivativeSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5AntiderivativeSim),
  { loading: LoadingWidget, ssr: false }
);
const C5LHopitalSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C5LHopitalSim),
  { loading: LoadingWidget, ssr: false }
);
const C6SolvingInverseSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C6SolvingInverseSim),
  { loading: LoadingWidget, ssr: false }
);
const C6OneToOneSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C6OneToOneSim),
  { loading: LoadingWidget, ssr: false }
);
const C6InverseReflectionSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C6InverseReflectionSim),
  { loading: LoadingWidget, ssr: false }
);
const C6InverseTheoremSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C6InverseTheoremSim),
  { loading: LoadingWidget, ssr: false }
);
const C6InverseTrigSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C6InverseTrigSim),
  { loading: LoadingWidget, ssr: false }
);
const C7CartesianSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C7CartesianSim),
  { loading: LoadingWidget, ssr: false }
);
const C7ParametricSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C7ParametricSim),
  { loading: LoadingWidget, ssr: false }
);
const C7PolarSim = dynamic(
  () => import("./calculus-sims").then((module) => module.C7PolarSim),
  { loading: LoadingWidget, ssr: false }
);
const C8RiemannSim = dynamic(() => import("./calculus-sims").then((m) => m.C8RiemannSim), { loading: LoadingWidget, ssr: false });
const C8DarbouxSim = dynamic(() => import("./calculus-sims").then((m) => m.C8DarbouxSim), { loading: LoadingWidget, ssr: false });
const C8SignedAreaSim = dynamic(() => import("./calculus-sims").then((m) => m.C8SignedAreaSim), { loading: LoadingWidget, ssr: false });
const C8AdditivitySim = dynamic(() => import("./calculus-sims").then((m) => m.C8AdditivitySim), { loading: LoadingWidget, ssr: false });
const C8Ftc1Sim = dynamic(() => import("./calculus-sims").then((m) => m.C8Ftc1Sim), { loading: LoadingWidget, ssr: false });
const C8Ftc2Sim = dynamic(() => import("./calculus-sims").then((m) => m.C8Ftc2Sim), { loading: LoadingWidget, ssr: false });
const C8IndefiniteSim = dynamic(() => import("./calculus-sims").then((m) => m.C8IndefiniteSim), { loading: LoadingWidget, ssr: false });
const C8SubstitutionSim = dynamic(() => import("./calculus-sims").then((m) => m.C8SubstitutionSim), { loading: LoadingWidget, ssr: false });
const C8ByPartsSim = dynamic(() => import("./calculus-sims").then((m) => m.C8ByPartsSim), { loading: LoadingWidget, ssr: false });
const C8ImproperSim = dynamic(() => import("./calculus-sims").then((m) => m.C8ImproperSim), { loading: LoadingWidget, ssr: false });
const C8ComparisonSim = dynamic(() => import("./calculus-sims").then((m) => m.C8ComparisonSim), { loading: LoadingWidget, ssr: false });
const C8IntegralFunctionSim = dynamic(() => import("./calculus-sims").then((m) => m.C8IntegralFunctionSim), { loading: LoadingWidget, ssr: false });
const C9PowersLogsSim = dynamic(() => import("./calculus-sims").then((m) => m.C9PowersLogsSim), { loading: LoadingWidget, ssr: false });
const C9NaturalLogSim = dynamic(() => import("./calculus-sims").then((m) => m.C9NaturalLogSim), { loading: LoadingWidget, ssr: false });
const C9ExponentialSim = dynamic(() => import("./calculus-sims").then((m) => m.C9ExponentialSim), { loading: LoadingWidget, ssr: false });
const C9OtherBasesSim = dynamic(() => import("./calculus-sims").then((m) => m.C9OtherBasesSim), { loading: LoadingWidget, ssr: false });
const C9IntegrationLnSim = dynamic(() => import("./calculus-sims").then((m) => m.C9IntegrationLnSim), { loading: LoadingWidget, ssr: false });
const C9LogDiffSim = dynamic(() => import("./calculus-sims").then((m) => m.C9LogDiffSim), { loading: LoadingWidget, ssr: false });
const C9IndeterminateSim = dynamic(() => import("./calculus-sims").then((m) => m.C9IndeterminateSim), { loading: LoadingWidget, ssr: false });
const C10SinhCoshSim = dynamic(() => import("./calculus-sims").then((m) => m.C10SinhCoshSim), { loading: LoadingWidget, ssr: false });
const C10OtherHyperbolicSim = dynamic(() => import("./calculus-sims").then((m) => m.C10OtherHyperbolicSim), { loading: LoadingWidget, ssr: false });
const C10IdentitySim = dynamic(() => import("./calculus-sims").then((m) => m.C10IdentitySim), { loading: LoadingWidget, ssr: false });
const C10DerivativeSim = dynamic(() => import("./calculus-sims").then((m) => m.C10DerivativeSim), { loading: LoadingWidget, ssr: false });
const C10InverseSim = dynamic(() => import("./calculus-sims").then((m) => m.C10InverseSim), { loading: LoadingWidget, ssr: false });
const C10IntegrationSim = dynamic(() => import("./calculus-sims").then((m) => m.C10IntegrationSim), { loading: LoadingWidget, ssr: false });
const C10ComparisonSim = dynamic(() => import("./calculus-sims").then((m) => m.C10ComparisonSim), { loading: LoadingWidget, ssr: false });
const C10CatenarySim = dynamic(() => import("./calculus-sims").then((m) => m.C10CatenarySim), { loading: LoadingWidget, ssr: false });
const ComplexPlaneWidget = dynamic(
  () => import("./complex-plane").then((module) => module.ComplexPlaneWidget),
  { loading: LoadingWidget, ssr: false }
);
const ImplicitDifferentiationWidget = dynamic(
  () =>
    import("./implicit-differentiation").then(
      (module) => module.ImplicitDifferentiationWidget
    ),
  { loading: LoadingWidget, ssr: false }
);
const LimitExplorerWidget = dynamic(
  () => import("./limit-explorer").then((module) => module.LimitExplorerWidget),
  { loading: LoadingWidget, ssr: false }
);
const LinearSystemSolverWidget = dynamic(
  () =>
    import("./linear-system-solver").then((module) => module.LinearSystemSolverWidget),
  { loading: LoadingWidget, ssr: false }
);
const MatrixTransformerWidget = dynamic(
  () => import("./matrix-transformer").then((module) => module.MatrixTransformerWidget),
  { loading: LoadingWidget, ssr: false }
);
const RelatedRatesWidget = dynamic(
  () => import("./related-rates").then((module) => module.RelatedRatesWidget),
  { loading: LoadingWidget, ssr: false }
);
const RiemannSumWidget = dynamic(
  () => import("./riemann-sum").then((module) => module.RiemannSumWidget),
  { loading: LoadingWidget, ssr: false }
);
const SecantTangentWidget = dynamic(
  () => import("./secant-tangent").then((module) => module.SecantTangentWidget),
  { loading: LoadingWidget, ssr: false }
);
const VectorPlaygroundWidget = dynamic(
  () => import("./vector-playground").then((module) => module.VectorPlaygroundWidget),
  { loading: LoadingWidget, ssr: false }
);
const ActiveRecallCheckpointWidget = dynamic(
  () =>
    import("./advanced-topic-widgets").then(
      (module) => module.ActiveRecallCheckpointWidget
    ),
  { loading: LoadingWidget, ssr: false }
);
const ComplexRootsLociLab = dynamic(
  () => import("./advanced-topic-widgets").then((module) => module.ComplexRootsLociLab),
  { loading: LoadingWidget, ssr: false }
);
const ContinuityIvtVisualiser = dynamic(
  () =>
    import("./advanced-topic-widgets").then((module) => module.ContinuityIvtVisualiser),
  { loading: LoadingWidget, ssr: false }
);
const CurveSketchingLab = dynamic(
  () => import("./advanced-topic-widgets").then((module) => module.CurveSketchingLab),
  { loading: LoadingWidget, ssr: false }
);
const FunctionInequalityRefresher = dynamic(
  () =>
    import("./advanced-topic-widgets").then(
      (module) => module.FunctionInequalityRefresher
    ),
  { loading: LoadingWidget, ssr: false }
);
const HyperbolicVisualiser = dynamic(
  () =>
    import("./advanced-topic-widgets").then((module) => module.HyperbolicVisualiser),
  { loading: LoadingWidget, ssr: false }
);
const IntegrationTechniqueTrainer = dynamic(
  () =>
    import("./advanced-topic-widgets").then(
      (module) => module.IntegrationTechniqueTrainer
    ),
  { loading: LoadingWidget, ssr: false }
);
const InverseFunctionVisualiser = dynamic(
  () =>
    import("./advanced-topic-widgets").then(
      (module) => module.InverseFunctionVisualiser
    ),
  { loading: LoadingWidget, ssr: false }
);
const LogExpVisualiser = dynamic(
  () => import("./advanced-topic-widgets").then((module) => module.LogExpVisualiser),
  { loading: LoadingWidget, ssr: false }
);
const MapleSandboxWidget = dynamic(
  () => import("./advanced-topic-widgets").then((module) => module.MapleSandboxWidget),
  { loading: LoadingWidget, ssr: false }
);
const MatrixInverseDeterminantTrainer = dynamic(
  () =>
    import("./advanced-topic-widgets").then(
      (module) => module.MatrixInverseDeterminantTrainer
    ),
  { loading: LoadingWidget, ssr: false }
);
const MvtOptimisationExplorer = dynamic(
  () =>
    import("./advanced-topic-widgets").then((module) => module.MvtOptimisationExplorer),
  { loading: LoadingWidget, ssr: false }
);
const ParameterGaussianTrainer = dynamic(
  () =>
    import("./advanced-topic-widgets").then(
      (module) => module.ParameterGaussianTrainer
    ),
  { loading: LoadingWidget, ssr: false }
);
const ProofStepFillWidget = dynamic(
  () => import("./advanced-topic-widgets").then((module) => module.ProofStepFillWidget),
  { loading: LoadingWidget, ssr: false }
);
const RevisionGauntletWidget = dynamic(
  () =>
    import("./advanced-topic-widgets").then((module) => module.RevisionGauntletWidget),
  { loading: LoadingWidget, ssr: false }
);
const VectorGeometryLab = dynamic(
  () => import("./advanced-topic-widgets").then((module) => module.VectorGeometryLab),
  { loading: LoadingWidget, ssr: false }
);
const NumberLineIntervalWidget = dynamic(
  () => import("./revision-visuals").then((module) => module.NumberLineIntervalWidget),
  { loading: LoadingWidget, ssr: false }
);
const UnitCircleWidget = dynamic(
  () => import("./revision-visuals").then((module) => module.UnitCircleWidget),
  { loading: LoadingWidget, ssr: false }
);
const RevisionInequalitySimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionInequalitySimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionTrigSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionTrigSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionFunctionsSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionFunctionsSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionRationalLimitSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionRationalLimitSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionDifferentiationSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionDifferentiationSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionTangentNormalSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionTangentNormalSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionStationaryPointsSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionStationaryPointsSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionIntegrationSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionIntegrationSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionSubstitutionSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionSubstitutionSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionAreaVolumeSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionAreaVolumeSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionLogarithmsSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionLogarithmsSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionRemainderTheoremSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionRemainderTheoremSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);
const RevisionBinomialTheoremSimulator = dynamic(
  () =>
    import("./revision-lesson-simulators").then(
      (module) => module.RevisionBinomialTheoremSimulator
    ),
  { loading: LoadingWidget, ssr: false }
);

export const REQUIRED_BESPOKE_WIDGET_KEYS: CourseWidgetKey[] = [
  "a1-scalar-vector",
  "a1-vector-arithmetic",
  "a1-distance",
  "a1-lines",
  "a1-span",
  "a2-length",
  "a2-dot-product",
  "a2-projection",
  "a2-cross-product",
  "a2-triple-product",
  "a2-plane",
  "a3-number-systems",
  "a3-intro",
  "a3-arithmetic",
  "a3-conjugate",
  "a3-argand",
  "a3-polar",
  "a3-powers",
  "a3-trig",
  "a3-loci",
  "a3-roots",
  "a3-induction",
  "a3-binomial",
  "a4-two-line-system",
  "a4-matrix-notation",
  "a4-row-ops",
  "a4-gaussian",
  "a4-solubility",
  "a4-general-solution",
  "a4-homogeneous",
  "a4-application",
  "a5-multiply",
  "a5-transpose",
  "a5-inverse",
  "a5-determinant",
  "c1-intervals",
  "c1-inequalities",
  "c1-absolute-value",
  "c1-function-test",
  "c1-rational",
  "c1-trig",
  "c1-transform",
  "c1-implicit",
  "c1-continuity",
  "c2-limit-infinity",
  "c2-epsilon-m",
  "c2-epsilon-delta",
  "c2-limit-laws",
  "c2-limit-point",
  "c3-combining",
  "c3-interval-continuity",
  "c3-ivt",
  "c3-extreme-value",
  "c4-secant-tangent",
  "c4-rules",
  "c4-product-rule-proof",
  "c4-implicit-diff",
  "c4-split",
  "c4-linear-approx",
  "c4-rates",
  "c4-stationary",
  "c5-mvt",
  "c5-mvt-proof",
  "c5-mvt-inequality",
  "c5-error-bound",
  "c5-sign-derivative",
  "c5-concavity",
  "c5-critical-points",
  "c5-counting-zeros",
  "c5-antiderivative",
  "c5-lhopital",
  "c6-solving-inverse",
  "c6-one-to-one",
  "c6-inverse-reflection",
  "c6-inverse-theorem",
  "c6-inverse-trig",
  "c7-cartesian",
  "c7-parametric",
  "c7-polar",
  "c8-riemann",
  "c8-darboux",
  "c8-signed-area",
  "c8-additivity",
  "c8-ftc1",
  "c8-ftc2",
  "c8-indefinite",
  "c8-substitution",
  "c8-by-parts",
  "c8-improper",
  "c8-comparison",
  "c8-integral-function",
  "c9-powers-logs",
  "c9-natural-log",
  "c9-exponential",
  "c9-other-bases",
  "c9-integration-ln",
  "c9-log-diff",
  "c9-indeterminate",
  "c10-sinh-cosh",
  "c10-other",
  "c10-identity",
  "c10-derivative",
  "c10-inverse",
  "c10-integration",
  "c10-comparison",
  "c10-catenary",
  "line-plane-explorer",
  "scalar-triple-volume",
  "point-plane-distance",
  "complex-roots-loci",
  "parameter-gaussian-trainer",
  "matrix-inverse-determinant",
  "function-inequality-refresher",
  "continuity-ivt",
  "mvt-optimization",
  "inverse-function",
  "curve-sketching",
  "integration-technique",
  "log-exp",
  "hyperbolic",
  "revision-gauntlet",
  "revision-area-volume-simulator",
  "revision-binomial-theorem-simulator",
  "revision-differentiation-simulator",
  "revision-functions-simulator",
  "revision-inequality-simulator",
  "revision-integration-simulator",
  "revision-logarithms-simulator",
  "revision-rational-limit-simulator",
  "revision-remainder-theorem-simulator",
  "revision-stationary-points-simulator",
  "revision-substitution-simulator",
  "revision-tangent-normal-simulator",
  "revision-trig-simulator"
];

export const COURSE_WIDGET_DEFINITIONS: Record<
  CourseWidgetKey,
  CourseWidgetDefinition
> = {
  "a1-distance": {
    key: "a1-distance",
    kind: "bespoke",
    label: "Distance",
    render: () => <A1DistanceSim />,
    strand: "Algebra"
  },
  "a1-lines": {
    key: "a1-lines",
    kind: "bespoke",
    label: "Lines",
    render: () => <A1LinesSim />,
    strand: "Algebra"
  },
  "a1-scalar-vector": {
    key: "a1-scalar-vector",
    kind: "bespoke",
    label: "Scalar vs vector",
    render: () => <A1ScalarVectorSim />,
    strand: "Algebra"
  },
  "a1-span": {
    key: "a1-span",
    kind: "bespoke",
    label: "Span",
    render: () => <A1SpanSim />,
    strand: "Algebra"
  },
  "a1-vector-arithmetic": {
    key: "a1-vector-arithmetic",
    kind: "bespoke",
    label: "Vector arithmetic",
    render: () => <A1VectorArithmeticSim />,
    strand: "Algebra"
  },
  "a2-cross-product": {
    key: "a2-cross-product",
    kind: "bespoke",
    label: "Cross product",
    render: () => <A2CrossProductSim />,
    strand: "Algebra"
  },
  "a2-dot-product": {
    key: "a2-dot-product",
    kind: "bespoke",
    label: "Dot product",
    render: () => <A2DotProductSim />,
    strand: "Algebra"
  },
  "a2-length": {
    key: "a2-length",
    kind: "bespoke",
    label: "Lengths",
    render: () => <A2LengthSim />,
    strand: "Algebra"
  },
  "a2-plane": {
    key: "a2-plane",
    kind: "bespoke",
    label: "Planes in R³",
    render: () => <A2PlaneSim />,
    strand: "Algebra"
  },
  "a2-projection": {
    key: "a2-projection",
    kind: "bespoke",
    label: "Projection",
    render: () => <A2ProjectionSim />,
    strand: "Algebra"
  },
  "a2-triple-product": {
    key: "a2-triple-product",
    kind: "bespoke",
    label: "Triple product",
    render: () => <A2TripleProductSim />,
    strand: "Algebra"
  },
  "a3-argand": {
    key: "a3-argand",
    kind: "bespoke",
    label: "Argand diagram",
    render: () => <A3ArgandSim />,
    strand: "Algebra"
  },
  "a3-arithmetic": {
    key: "a3-arithmetic",
    kind: "bespoke",
    label: "Complex arithmetic",
    render: () => <A3ArithmeticSim />,
    strand: "Algebra"
  },
  "a3-binomial": {
    key: "a3-binomial",
    kind: "bespoke",
    label: "Binomial theorem",
    render: () => <A3BinomialSim />,
    strand: "Algebra"
  },
  "a3-conjugate": {
    key: "a3-conjugate",
    kind: "bespoke",
    label: "Conjugate",
    render: () => <A3ConjugateSim />,
    strand: "Algebra"
  },
  "a3-induction": {
    key: "a3-induction",
    kind: "bespoke",
    label: "Induction",
    render: () => <A3InductionSim />,
    strand: "Algebra"
  },
  "a3-intro": {
    key: "a3-intro",
    kind: "bespoke",
    label: "z = a + bi",
    render: () => <A3IntroSim />,
    strand: "Algebra"
  },
  "a3-loci": {
    key: "a3-loci",
    kind: "bespoke",
    label: "Loci",
    render: () => <A3LociSim />,
    strand: "Algebra"
  },
  "a3-number-systems": {
    key: "a3-number-systems",
    kind: "bespoke",
    label: "Number systems",
    render: () => <A3NumberSystemsSim />,
    strand: "Algebra"
  },
  "a3-polar": {
    key: "a3-polar",
    kind: "bespoke",
    label: "Polar form",
    render: () => <A3PolarSim />,
    strand: "Algebra"
  },
  "a3-powers": {
    key: "a3-powers",
    kind: "bespoke",
    label: "Powers (de Moivre)",
    render: () => <A3PowersSim />,
    strand: "Algebra"
  },
  "a3-roots": {
    key: "a3-roots",
    kind: "bespoke",
    label: "Roots",
    render: () => <A3RootsSim />,
    strand: "Algebra"
  },
  "a3-trig": {
    key: "a3-trig",
    kind: "bespoke",
    label: "de Moivre trig",
    render: () => <A3TrigSim />,
    strand: "Algebra"
  },
  "a4-application": {
    key: "a4-application",
    kind: "bespoke",
    label: "Applied system",
    render: () => <A4ApplicationSim />,
    strand: "Algebra"
  },
  "a4-gaussian": {
    key: "a4-gaussian",
    kind: "bespoke",
    label: "Gaussian elimination",
    render: () => <A4GaussianSim />,
    strand: "Algebra"
  },
  "a4-general-solution": {
    key: "a4-general-solution",
    kind: "bespoke",
    label: "General solution",
    render: () => <A4GeneralSolutionSim />,
    strand: "Algebra"
  },
  "a4-homogeneous": {
    key: "a4-homogeneous",
    kind: "bespoke",
    label: "Ax=b vs Ax=0",
    render: () => <A4HomogeneousSim />,
    strand: "Algebra"
  },
  "a4-matrix-notation": {
    key: "a4-matrix-notation",
    kind: "bespoke",
    label: "Matrix notation",
    render: () => <A4MatrixNotationSim />,
    strand: "Algebra"
  },
  "a4-row-ops": {
    key: "a4-row-ops",
    kind: "bespoke",
    label: "Row operations",
    render: () => <A4RowOpsSim />,
    strand: "Algebra"
  },
  "a4-solubility": {
    key: "a4-solubility",
    kind: "bespoke",
    label: "Solubility",
    render: () => <A4SolubilitySim />,
    strand: "Algebra"
  },
  "a4-two-line-system": {
    key: "a4-two-line-system",
    kind: "bespoke",
    label: "Two-line system",
    render: () => <A4TwoLineSystemSim />,
    strand: "Algebra"
  },
  "a5-determinant": {
    key: "a5-determinant",
    kind: "bespoke",
    label: "Determinant",
    render: () => <A5DeterminantSim />,
    strand: "Algebra"
  },
  "a5-inverse": {
    key: "a5-inverse",
    kind: "bespoke",
    label: "Inverse",
    render: () => <A5InverseSim />,
    strand: "Algebra"
  },
  "a5-multiply": {
    key: "a5-multiply",
    kind: "bespoke",
    label: "Matrix multiplication",
    render: () => <A5MultiplySim />,
    strand: "Algebra"
  },
  "a5-transpose": {
    key: "a5-transpose",
    kind: "bespoke",
    label: "Transpose",
    render: () => <A5TransposeSim />,
    strand: "Algebra"
  },
  "c1-absolute-value": {
    key: "c1-absolute-value",
    kind: "bespoke",
    label: "Absolute values",
    render: () => <C1AbsoluteValueSim />,
    strand: "Calculus"
  },
  "c1-continuity": {
    key: "c1-continuity",
    kind: "bespoke",
    label: "Continuity",
    render: () => <C1ContinuitySim />,
    strand: "Calculus"
  },
  "c1-function-test": {
    key: "c1-function-test",
    kind: "bespoke",
    label: "Vertical line test",
    render: () => <C1FunctionTestSim />,
    strand: "Calculus"
  },
  "c1-implicit": {
    key: "c1-implicit",
    kind: "bespoke",
    label: "Implicit curves",
    render: () => <C1ImplicitSim />,
    strand: "Calculus"
  },
  "c1-inequalities": {
    key: "c1-inequalities",
    kind: "bespoke",
    label: "Inequalities",
    render: () => <C1InequalitySim />,
    strand: "Calculus"
  },
  "c1-intervals": {
    key: "c1-intervals",
    kind: "bespoke",
    label: "Intervals",
    render: () => <C1IntervalSim />,
    strand: "Calculus"
  },
  "c1-rational": {
    key: "c1-rational",
    kind: "bespoke",
    label: "Rational functions",
    render: () => <C1RationalSim />,
    strand: "Calculus"
  },
  "c1-transform": {
    key: "c1-transform",
    kind: "bespoke",
    label: "Transformations",
    render: () => <C1TransformSim />,
    strand: "Calculus"
  },
  "c1-trig": {
    key: "c1-trig",
    kind: "bespoke",
    label: "Trig functions",
    render: () => <C1TrigSim />,
    strand: "Calculus"
  },
  "c2-epsilon-delta": {
    key: "c2-epsilon-delta",
    kind: "bespoke",
    label: "ε–δ definition",
    render: () => <C2EpsilonDeltaSim />,
    strand: "Calculus"
  },
  "c2-epsilon-m": {
    key: "c2-epsilon-m",
    kind: "bespoke",
    label: "ε–M definition",
    render: () => <C2EpsilonMSim />,
    strand: "Calculus"
  },
  "c2-limit-infinity": {
    key: "c2-limit-infinity",
    kind: "bespoke",
    label: "Limits at infinity",
    render: () => <C2LimitAtInfinitySim />,
    strand: "Calculus"
  },
  "c2-limit-laws": {
    key: "c2-limit-laws",
    kind: "bespoke",
    label: "Limit laws",
    render: () => <C2LimitLawsSim />,
    strand: "Calculus"
  },
  "c2-limit-point": {
    key: "c2-limit-point",
    kind: "bespoke",
    label: "Limits at a point",
    render: () => <C2LimitAtPointSim />,
    strand: "Calculus"
  },
  "c3-combining": {
    key: "c3-combining",
    kind: "bespoke",
    label: "Combining functions",
    render: () => <C3CombiningSim />,
    strand: "Calculus"
  },
  "c3-extreme-value": {
    key: "c3-extreme-value",
    kind: "bespoke",
    label: "Max–min theorem",
    render: () => <C3ExtremeValueSim />,
    strand: "Calculus"
  },
  "c3-interval-continuity": {
    key: "c3-interval-continuity",
    kind: "bespoke",
    label: "Continuity on intervals",
    render: () => <C3IntervalContinuitySim />,
    strand: "Calculus"
  },
  "c3-ivt": {
    key: "c3-ivt",
    kind: "bespoke",
    label: "Intermediate value",
    render: () => <C3IvtSim />,
    strand: "Calculus"
  },
  "c4-implicit-diff": {
    key: "c4-implicit-diff",
    kind: "bespoke",
    label: "Implicit differentiation",
    render: () => <C4ImplicitSim />,
    strand: "Calculus"
  },
  "c4-linear-approx": {
    key: "c4-linear-approx",
    kind: "bespoke",
    label: "Linear approximation",
    render: () => <C4LinearApproxSim />,
    strand: "Calculus"
  },
  "c4-product-rule-proof": {
    key: "c4-product-rule-proof",
    kind: "bespoke",
    label: "Product rule proof",
    render: () => <C4ProductRuleProofSim />,
    strand: "Calculus"
  },
  "c4-rates": {
    key: "c4-rates",
    kind: "bespoke",
    label: "Rates of change",
    render: () => <C4RatesSim />,
    strand: "Calculus"
  },
  "c4-rules": {
    key: "c4-rules",
    kind: "bespoke",
    label: "Differentiation rules",
    render: () => <C4RulesSim />,
    strand: "Calculus"
  },
  "c4-secant-tangent": {
    key: "c4-secant-tangent",
    kind: "bespoke",
    label: "Secant to tangent",
    render: () => <C4SecantTangentSim />,
    strand: "Calculus"
  },
  "c4-split": {
    key: "c4-split",
    kind: "bespoke",
    label: "Differentiability",
    render: () => <C4SplitSim />,
    strand: "Calculus"
  },
  "c4-stationary": {
    key: "c4-stationary",
    kind: "bespoke",
    label: "Stationary points",
    render: () => <C4StationarySim />,
    strand: "Calculus"
  },
  "c5-antiderivative": {
    key: "c5-antiderivative",
    kind: "bespoke",
    label: "Antiderivatives",
    render: () => <C5AntiderivativeSim />,
    strand: "Calculus"
  },
  "c5-concavity": {
    key: "c5-concavity",
    kind: "bespoke",
    label: "Concavity",
    render: () => <C5ConcavitySim />,
    strand: "Calculus"
  },
  "c5-counting-zeros": {
    key: "c5-counting-zeros",
    kind: "bespoke",
    label: "Counting zeros",
    render: () => <C5CountingZerosSim />,
    strand: "Calculus"
  },
  "c5-critical-points": {
    key: "c5-critical-points",
    kind: "bespoke",
    label: "Critical points",
    render: () => <C5CriticalSim />,
    strand: "Calculus"
  },
  "c5-error-bound": {
    key: "c5-error-bound",
    kind: "bespoke",
    label: "Error bounds",
    render: () => <C5ErrorBoundSim />,
    strand: "Calculus"
  },
  "c5-lhopital": {
    key: "c5-lhopital",
    kind: "bespoke",
    label: "L'Hopital's rule",
    render: () => <C5LHopitalSim />,
    strand: "Calculus"
  },
  "c5-mvt": {
    key: "c5-mvt",
    kind: "bespoke",
    label: "Mean value theorem",
    render: () => <C5MvtSim />,
    strand: "Calculus"
  },
  "c5-mvt-inequality": {
    key: "c5-mvt-inequality",
    kind: "bespoke",
    label: "MVT inequalities",
    render: () => <C5InequalitySim />,
    strand: "Calculus"
  },
  "c5-mvt-proof": {
    key: "c5-mvt-proof",
    kind: "bespoke",
    label: "MVT proof",
    render: () => <C5MvtProofSim />,
    strand: "Calculus"
  },
  "c5-sign-derivative": {
    key: "c5-sign-derivative",
    kind: "bespoke",
    label: "Sign of f′",
    render: () => <C5SignSim />,
    strand: "Calculus"
  },
  "c6-inverse-reflection": {
    key: "c6-inverse-reflection",
    kind: "bespoke",
    label: "Inverse (reflection)",
    render: () => <C6InverseReflectionSim />,
    strand: "Calculus"
  },
  "c6-inverse-theorem": {
    key: "c6-inverse-theorem",
    kind: "bespoke",
    label: "Inverse function theorem",
    render: () => <C6InverseTheoremSim />,
    strand: "Calculus"
  },
  "c6-inverse-trig": {
    key: "c6-inverse-trig",
    kind: "bespoke",
    label: "Inverse trig",
    render: () => <C6InverseTrigSim />,
    strand: "Calculus"
  },
  "c6-one-to-one": {
    key: "c6-one-to-one",
    kind: "bespoke",
    label: "One-to-one",
    render: () => <C6OneToOneSim />,
    strand: "Calculus"
  },
  "c6-solving-inverse": {
    key: "c6-solving-inverse",
    kind: "bespoke",
    label: "Reading backwards",
    render: () => <C6SolvingInverseSim />,
    strand: "Calculus"
  },
  "c7-cartesian": {
    key: "c7-cartesian",
    kind: "bespoke",
    label: "Cartesian sketching",
    render: () => <C7CartesianSim />,
    strand: "Calculus"
  },
  "c7-parametric": {
    key: "c7-parametric",
    kind: "bespoke",
    label: "Parametric curves",
    render: () => <C7ParametricSim />,
    strand: "Calculus"
  },
  "c7-polar": {
    key: "c7-polar",
    kind: "bespoke",
    label: "Polar curves",
    render: () => <C7PolarSim />,
    strand: "Calculus"
  },
  "c8-additivity": { key: "c8-additivity", kind: "bespoke", label: "Additivity", render: () => <C8AdditivitySim />, strand: "Calculus" },
  "c8-by-parts": { key: "c8-by-parts", kind: "bespoke", label: "Integration by parts", render: () => <C8ByPartsSim />, strand: "Calculus" },
  "c8-comparison": { key: "c8-comparison", kind: "bespoke", label: "Comparison test", render: () => <C8ComparisonSim />, strand: "Calculus" },
  "c8-darboux": { key: "c8-darboux", kind: "bespoke", label: "Upper/lower sums", render: () => <C8DarbouxSim />, strand: "Calculus" },
  "c8-ftc1": { key: "c8-ftc1", kind: "bespoke", label: "First FTC", render: () => <C8Ftc1Sim />, strand: "Calculus" },
  "c8-ftc2": { key: "c8-ftc2", kind: "bespoke", label: "Second FTC", render: () => <C8Ftc2Sim />, strand: "Calculus" },
  "c8-improper": { key: "c8-improper", kind: "bespoke", label: "Improper integrals", render: () => <C8ImproperSim />, strand: "Calculus" },
  "c8-indefinite": { key: "c8-indefinite", kind: "bespoke", label: "Indefinite integrals", render: () => <C8IndefiniteSim />, strand: "Calculus" },
  "c8-integral-function": { key: "c8-integral-function", kind: "bespoke", label: "Integral functions", render: () => <C8IntegralFunctionSim />, strand: "Calculus" },
  "c8-riemann": { key: "c8-riemann", kind: "bespoke", label: "Riemann sums", render: () => <C8RiemannSim />, strand: "Calculus" },
  "c8-signed-area": { key: "c8-signed-area", kind: "bespoke", label: "Signed area", render: () => <C8SignedAreaSim />, strand: "Calculus" },
  "c8-substitution": { key: "c8-substitution", kind: "bespoke", label: "Substitution", render: () => <C8SubstitutionSim />, strand: "Calculus" },
  "c9-exponential": { key: "c9-exponential", kind: "bespoke", label: "Exponential", render: () => <C9ExponentialSim />, strand: "Calculus" },
  "c9-indeterminate": { key: "c9-indeterminate", kind: "bespoke", label: "Indeterminate powers", render: () => <C9IndeterminateSim />, strand: "Calculus" },
  "c9-integration-ln": { key: "c9-integration-ln", kind: "bespoke", label: "Integration and ln", render: () => <C9IntegrationLnSim />, strand: "Calculus" },
  "c9-log-diff": { key: "c9-log-diff", kind: "bespoke", label: "Log differentiation", render: () => <C9LogDiffSim />, strand: "Calculus" },
  "c9-natural-log": { key: "c9-natural-log", kind: "bespoke", label: "Natural log", render: () => <C9NaturalLogSim />, strand: "Calculus" },
  "c9-other-bases": { key: "c9-other-bases", kind: "bespoke", label: "Other bases", render: () => <C9OtherBasesSim />, strand: "Calculus" },
  "c9-powers-logs": { key: "c9-powers-logs", kind: "bespoke", label: "Powers and logs", render: () => <C9PowersLogsSim />, strand: "Calculus" },
  "c10-catenary": { key: "c10-catenary", kind: "bespoke", label: "Catenary", render: () => <C10CatenarySim />, strand: "Calculus" },
  "c10-comparison": { key: "c10-comparison", kind: "bespoke", label: "Circle vs hyperbola", render: () => <C10ComparisonSim />, strand: "Calculus" },
  "c10-derivative": { key: "c10-derivative", kind: "bespoke", label: "Hyperbolic derivatives", render: () => <C10DerivativeSim />, strand: "Calculus" },
  "c10-identity": { key: "c10-identity", kind: "bespoke", label: "Hyperbolic identity", render: () => <C10IdentitySim />, strand: "Calculus" },
  "c10-integration": { key: "c10-integration", kind: "bespoke", label: "Inverse hyperbolic integrals", render: () => <C10IntegrationSim />, strand: "Calculus" },
  "c10-inverse": { key: "c10-inverse", kind: "bespoke", label: "Inverse hyperbolic", render: () => <C10InverseSim />, strand: "Calculus" },
  "c10-other": { key: "c10-other", kind: "bespoke", label: "Other hyperbolic", render: () => <C10OtherHyperbolicSim />, strand: "Calculus" },
  "c10-sinh-cosh": { key: "c10-sinh-cosh", kind: "bespoke", label: "Sinh and cosh", render: () => <C10SinhCoshSim />, strand: "Calculus" },
  "active-recall": {
    key: "active-recall",
    kind: "no-widget-needed",
    label: "Active recall",
    noWidgetReason:
      "This idea is best practised as a recall checkpoint rather than a visual manipulation.",
    render: () => <ActiveRecallCheckpointWidget />,
    strand: "Algebra"
  },
  complex: {
    key: "complex",
    kind: "bespoke",
    label: "Complex plane",
    render: () => <ComplexPlaneWidget />,
    strand: "Algebra"
  },
  "complex-roots-loci": {
    key: "complex-roots-loci",
    kind: "bespoke",
    label: "Roots/loci",
    render: () => <ComplexRootsLociLab />,
    strand: "Algebra"
  },
  "continuity-ivt": {
    key: "continuity-ivt",
    kind: "bespoke",
    label: "Continuity",
    render: () => <ContinuityIvtVisualiser />,
    strand: "Calculus"
  },
  "curve-sketching": {
    key: "curve-sketching",
    kind: "bespoke",
    label: "Curves",
    render: () => <CurveSketchingLab />,
    strand: "Calculus"
  },
  "function-inequality-refresher": {
    key: "function-inequality-refresher",
    kind: "bespoke",
    label: "Functions",
    render: () => <FunctionInequalityRefresher />,
    strand: "Calculus"
  },
  hyperbolic: {
    key: "hyperbolic",
    kind: "bespoke",
    label: "Hyperbolic",
    render: () => <HyperbolicVisualiser />,
    strand: "Calculus"
  },
  implicit: {
    key: "implicit",
    kind: "bespoke",
    label: "Implicit",
    render: () => <ImplicitDifferentiationWidget />,
    strand: "Calculus"
  },
  "implicit-differentiation": {
    key: "implicit-differentiation",
    kind: "bespoke",
    label: "Implicit",
    render: () => <ImplicitDifferentiationWidget />,
    strand: "Calculus"
  },
  "integration-technique": {
    key: "integration-technique",
    kind: "bespoke",
    label: "Integration",
    render: () => <IntegrationTechniqueTrainer />,
    strand: "Calculus"
  },
  "inverse-function": {
    key: "inverse-function",
    kind: "bespoke",
    label: "Inverses",
    render: () => <InverseFunctionVisualiser />,
    strand: "Calculus"
  },
  "limit-explorer": {
    key: "limit-explorer",
    kind: "bespoke",
    label: "Limits",
    render: () => <LimitExplorerWidget />,
    strand: "Calculus"
  },
  limits: {
    key: "limits",
    kind: "bespoke",
    label: "Limits",
    render: () => <LimitExplorerWidget />,
    strand: "Calculus"
  },
  "line-plane-explorer": {
    key: "line-plane-explorer",
    kind: "bespoke",
    label: "Lines/planes",
    render: () => <VectorGeometryLab variant="line-plane-explorer" />,
    strand: "Algebra"
  },
  "log-exp": {
    key: "log-exp",
    kind: "bespoke",
    label: "Log/exp",
    render: () => <LogExpVisualiser />,
    strand: "Calculus"
  },
  "maple-sandbox": {
    key: "maple-sandbox",
    kind: "maple-sandbox",
    label: "Maple sandbox",
    render: () => <MapleSandboxWidget />,
    strand: "Algebra"
  },
  matrix: {
    key: "matrix",
    kind: "bespoke",
    label: "Matrix transformer",
    render: () => <MatrixTransformerWidget />,
    strand: "Algebra"
  },
  "matrix-inverse-determinant": {
    key: "matrix-inverse-determinant",
    kind: "bespoke",
    label: "Inverse/det",
    render: () => <MatrixInverseDeterminantTrainer />,
    strand: "Algebra"
  },
  "mvt-optimization": {
    key: "mvt-optimization",
    kind: "bespoke",
    label: "MVT",
    render: () => <MvtOptimisationExplorer />,
    strand: "Calculus"
  },
  "number-line-interval": {
    key: "number-line-interval",
    kind: "bespoke",
    label: "Interval number line",
    render: () => <NumberLineIntervalWidget />,
    strand: "Revision"
  },
  "parameter-gaussian-trainer": {
    key: "parameter-gaussian-trainer",
    kind: "bespoke",
    label: "Parameter systems",
    render: () => <ParameterGaussianTrainer />,
    strand: "Algebra"
  },
  "point-plane-distance": {
    key: "point-plane-distance",
    kind: "bespoke",
    label: "Point-plane distance",
    render: () => <VectorGeometryLab variant="point-plane-distance" />,
    strand: "Algebra"
  },
  "proof-step-fill": {
    key: "proof-step-fill",
    kind: "bespoke",
    label: "Proof steps",
    render: () => <ProofStepFillWidget />,
    strand: "Algebra"
  },
  rates: {
    key: "rates",
    kind: "bespoke",
    label: "Related rates",
    render: () => <RelatedRatesWidget />,
    strand: "Calculus"
  },
  "related-rates": {
    key: "related-rates",
    kind: "bespoke",
    label: "Related rates",
    render: () => <RelatedRatesWidget />,
    strand: "Calculus"
  },
  "revision-gauntlet": {
    key: "revision-gauntlet",
    kind: "revision-gauntlet",
    label: "Revision",
    render: () => <RevisionGauntletWidget />,
    strand: "Revision"
  },
  "revision-area-volume-simulator": {
    key: "revision-area-volume-simulator",
    kind: "bespoke",
    label: "Area/volume",
    render: () => <RevisionAreaVolumeSimulator />,
    strand: "Revision"
  },
  "revision-binomial-theorem-simulator": {
    key: "revision-binomial-theorem-simulator",
    kind: "bespoke",
    label: "Binomial",
    render: () => <RevisionBinomialTheoremSimulator />,
    strand: "Revision"
  },
  "revision-differentiation-simulator": {
    key: "revision-differentiation-simulator",
    kind: "bespoke",
    label: "Differentiation",
    render: () => <RevisionDifferentiationSimulator />,
    strand: "Revision"
  },
  "revision-functions-simulator": {
    key: "revision-functions-simulator",
    kind: "bespoke",
    label: "Functions",
    render: () => <RevisionFunctionsSimulator />,
    strand: "Revision"
  },
  "revision-inequality-simulator": {
    key: "revision-inequality-simulator",
    kind: "bespoke",
    label: "Inequalities",
    render: () => <RevisionInequalitySimulator />,
    strand: "Revision"
  },
  "revision-integration-simulator": {
    key: "revision-integration-simulator",
    kind: "bespoke",
    label: "Integration",
    render: () => <RevisionIntegrationSimulator />,
    strand: "Revision"
  },
  "revision-logarithms-simulator": {
    key: "revision-logarithms-simulator",
    kind: "bespoke",
    label: "Logarithms",
    render: () => <RevisionLogarithmsSimulator />,
    strand: "Revision"
  },
  "revision-rational-limit-simulator": {
    key: "revision-rational-limit-simulator",
    kind: "bespoke",
    label: "Limits",
    render: () => <RevisionRationalLimitSimulator />,
    strand: "Revision"
  },
  "revision-remainder-theorem-simulator": {
    key: "revision-remainder-theorem-simulator",
    kind: "bespoke",
    label: "Remainder",
    render: () => <RevisionRemainderTheoremSimulator />,
    strand: "Revision"
  },
  "revision-stationary-points-simulator": {
    key: "revision-stationary-points-simulator",
    kind: "bespoke",
    label: "Stationary",
    render: () => <RevisionStationaryPointsSimulator />,
    strand: "Revision"
  },
  "revision-substitution-simulator": {
    key: "revision-substitution-simulator",
    kind: "bespoke",
    label: "Substitution",
    render: () => <RevisionSubstitutionSimulator />,
    strand: "Revision"
  },
  "revision-tangent-normal-simulator": {
    key: "revision-tangent-normal-simulator",
    kind: "bespoke",
    label: "Tangent/normal",
    render: () => <RevisionTangentNormalSimulator />,
    strand: "Revision"
  },
  "revision-trig-simulator": {
    key: "revision-trig-simulator",
    kind: "bespoke",
    label: "Trig",
    render: () => <RevisionTrigSimulator />,
    strand: "Revision"
  },
  riemann: {
    key: "riemann",
    kind: "bespoke",
    label: "Riemann sum",
    render: () => <RiemannSumWidget />,
    strand: "Calculus"
  },
  "riemann-sum": {
    key: "riemann-sum",
    kind: "bespoke",
    label: "Riemann sum",
    render: () => <RiemannSumWidget />,
    strand: "Calculus"
  },
  "scalar-triple-volume": {
    key: "scalar-triple-volume",
    kind: "bespoke",
    label: "Triple product",
    render: () => <VectorGeometryLab variant="scalar-triple-volume" />,
    strand: "Algebra"
  },
  secant: {
    key: "secant",
    kind: "bespoke",
    label: "Secant tangent",
    render: () => <SecantTangentWidget />,
    strand: "Calculus"
  },
  "secant-tangent": {
    key: "secant-tangent",
    kind: "bespoke",
    label: "Secant tangent",
    render: () => <SecantTangentWidget />,
    strand: "Calculus"
  },
  systems: {
    key: "systems",
    kind: "bespoke",
    label: "System solver",
    render: () => <LinearSystemSolverWidget />,
    strand: "Algebra"
  },
  "unit-circle": {
    key: "unit-circle",
    kind: "bespoke",
    label: "Unit circle",
    render: () => <UnitCircleWidget />,
    strand: "Revision"
  },
  vectors: {
    key: "vectors",
    kind: "bespoke",
    label: "3D vectors",
    render: () => <VectorPlaygroundWidget />,
    strand: "Algebra"
  }
};

export const INTERACTIVE_LAB_WIDGET_KEYS: CourseWidgetKey[] = [
  "a1-scalar-vector",
  "a1-vector-arithmetic",
  "a1-distance",
  "a1-lines",
  "a1-span",
  "a2-length",
  "a2-dot-product",
  "a2-projection",
  "a2-cross-product",
  "a2-triple-product",
  "a2-plane",
  "a3-number-systems",
  "a3-intro",
  "a3-arithmetic",
  "a3-conjugate",
  "a3-argand",
  "a3-polar",
  "a3-powers",
  "a3-trig",
  "a3-loci",
  "a3-roots",
  "a3-induction",
  "a3-binomial",
  "a4-two-line-system",
  "a4-matrix-notation",
  "a4-row-ops",
  "a4-gaussian",
  "a4-solubility",
  "a4-general-solution",
  "a4-homogeneous",
  "a4-application",
  "a5-multiply",
  "a5-transpose",
  "a5-inverse",
  "a5-determinant",
  "c1-intervals",
  "c1-inequalities",
  "c1-absolute-value",
  "c1-function-test",
  "c1-rational",
  "c1-trig",
  "c1-transform",
  "c1-implicit",
  "c1-continuity",
  "c2-limit-infinity",
  "c2-epsilon-m",
  "c2-epsilon-delta",
  "c2-limit-laws",
  "c2-limit-point",
  "c3-combining",
  "c3-interval-continuity",
  "c3-ivt",
  "c3-extreme-value",
  "c4-secant-tangent",
  "c4-rules",
  "c4-product-rule-proof",
  "c4-implicit-diff",
  "c4-split",
  "c4-linear-approx",
  "c4-rates",
  "c4-stationary",
  "c5-mvt",
  "c5-mvt-proof",
  "c5-mvt-inequality",
  "c5-error-bound",
  "c5-sign-derivative",
  "c5-concavity",
  "c5-critical-points",
  "c5-counting-zeros",
  "c5-antiderivative",
  "c5-lhopital",
  "c6-solving-inverse",
  "c6-one-to-one",
  "c6-inverse-reflection",
  "c6-inverse-theorem",
  "c6-inverse-trig",
  "c7-cartesian",
  "c7-parametric",
  "c7-polar",
  "c8-riemann",
  "c8-darboux",
  "c8-signed-area",
  "c8-additivity",
  "c8-ftc1",
  "c8-ftc2",
  "c8-indefinite",
  "c8-substitution",
  "c8-by-parts",
  "c8-improper",
  "c8-comparison",
  "c8-integral-function",
  "c9-powers-logs",
  "c9-natural-log",
  "c9-exponential",
  "c9-other-bases",
  "c9-integration-ln",
  "c9-log-diff",
  "c9-indeterminate",
  "c10-sinh-cosh",
  "c10-other",
  "c10-identity",
  "c10-derivative",
  "c10-inverse",
  "c10-integration",
  "c10-comparison",
  "c10-catenary",
  "complex",
  "vectors",
  "matrix",
  "systems",
  "limit-explorer",
  "secant-tangent",
  "riemann-sum",
  "implicit-differentiation",
  "related-rates",
  "line-plane-explorer",
  "scalar-triple-volume",
  "point-plane-distance",
  "complex-roots-loci",
  "parameter-gaussian-trainer",
  "matrix-inverse-determinant",
  "function-inequality-refresher",
  "continuity-ivt",
  "mvt-optimization",
  "inverse-function",
  "curve-sketching",
  "integration-technique",
  "log-exp",
  "hyperbolic",
  "revision-gauntlet",
  "revision-area-volume-simulator",
  "revision-binomial-theorem-simulator",
  "revision-differentiation-simulator",
  "revision-functions-simulator",
  "revision-inequality-simulator",
  "revision-integration-simulator",
  "revision-logarithms-simulator",
  "revision-rational-limit-simulator",
  "revision-remainder-theorem-simulator",
  "revision-stationary-points-simulator",
  "revision-substitution-simulator",
  "revision-tangent-normal-simulator",
  "revision-trig-simulator",
  "maple-sandbox"
];

export function isCourseWidgetKey(value: string): value is CourseWidgetKey {
  return value in COURSE_WIDGET_DEFINITIONS;
}

export function getCourseWidgetDefinition(value: string) {
  return isCourseWidgetKey(value) ? COURSE_WIDGET_DEFINITIONS[value] : undefined;
}

export function CourseWidgetRenderer({ widgetKey }: { widgetKey: string }) {
  const definition = getCourseWidgetDefinition(widgetKey);

  if (!definition) {
    return (
      <div className="rounded-md border border-border bg-background p-3 text-sm text-muted-foreground">
        No interactive visual is registered for this topic yet. Use Learn, Worked
        Examples, and Quick Checks for this topic.
      </div>
    );
  }

  return <>{definition.render()}</>;
}
