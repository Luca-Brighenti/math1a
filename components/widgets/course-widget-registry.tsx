"use client";

import dynamic from "next/dynamic";
import * as React from "react";

type WidgetStrand = "Algebra" | "Calculus" | "Revision";
type WidgetKind = "bespoke" | "maple-sandbox" | "revision-gauntlet" | "no-widget-needed";

export type CourseWidgetKey =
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
  | "parameter-gaussian-trainer"
  | "point-plane-distance"
  | "proof-step-fill"
  | "rates"
  | "related-rates"
  | "revision-gauntlet"
  | "riemann"
  | "riemann-sum"
  | "scalar-triple-volume"
  | "secant"
  | "secant-tangent"
  | "systems"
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
    import("./advanced-topic-widgets").then(
      (module) => module.ContinuityIvtVisualiser
    ),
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
  () => import("./advanced-topic-widgets").then((module) => module.HyperbolicVisualiser),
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
    import("./advanced-topic-widgets").then(
      (module) => module.MvtOptimisationExplorer
    ),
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

export const REQUIRED_BESPOKE_WIDGET_KEYS: CourseWidgetKey[] = [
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
  "revision-gauntlet"
];

export const COURSE_WIDGET_DEFINITIONS: Record<CourseWidgetKey, CourseWidgetDefinition> = {
  "active-recall": {
    key: "active-recall",
    kind: "no-widget-needed",
    label: "Active recall",
    noWidgetReason:
      "This leaf is best practised as a recall checkpoint rather than a visual manipulation.",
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
  "hyperbolic": {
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
  vectors: {
    key: "vectors",
    kind: "bespoke",
    label: "3D vectors",
    render: () => <VectorPlaygroundWidget />,
    strand: "Algebra"
  }
};

export const INTERACTIVE_LAB_WIDGET_KEYS: CourseWidgetKey[] = [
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
        No interactive widget is registered for this topic yet. Use the Learn,
        Worked Examples, and Practice tabs for this leaf.
      </div>
    );
  }

  return <>{definition.render()}</>;
}
