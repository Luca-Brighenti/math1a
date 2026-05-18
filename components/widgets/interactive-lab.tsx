"use client";

import dynamic from "next/dynamic";
import * as React from "react";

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
const FullCourseTopicWidget = dynamic(
  () => import("./full-course-topic").then((module) => module.FullCourseTopicWidget),
  { loading: LoadingWidget, ssr: false }
);

type WidgetKey =
  | "complex"
  | "vectors"
  | "matrix"
  | "systems"
  | "limits"
  | "secant"
  | "riemann"
  | "implicit"
  | "rates"
  | "line-plane-explorer"
  | "complex-roots-loci"
  | "matrix-inverse-determinant"
  | "function-inequality-refresher"
  | "continuity-ivt"
  | "mvt-optimization"
  | "inverse-function"
  | "curve-sketching"
  | "integration-technique"
  | "log-exp"
  | "hyperbolic"
  | "maple-sandbox";

interface WidgetDefinition {
  key: WidgetKey;
  label: string;
  strand: "Algebra" | "Calculus";
  render: () => React.ReactNode;
}

function LoadingWidget() {
  return (
    <div className="flex min-h-[260px] items-center justify-center rounded-lg border border-border bg-white/82 p-4 text-sm text-muted-foreground">
      Loading widget...
    </div>
  );
}

const WIDGETS: WidgetDefinition[] = [
  {
    key: "complex",
    label: "Complex plane",
    strand: "Algebra",
    render: () => <ComplexPlaneWidget />
  },
  {
    key: "vectors",
    label: "3D vectors",
    strand: "Algebra",
    render: () => <VectorPlaygroundWidget />
  },
  {
    key: "matrix",
    label: "Matrix transformer",
    strand: "Algebra",
    render: () => <MatrixTransformerWidget />
  },
  {
    key: "systems",
    label: "System solver",
    strand: "Algebra",
    render: () => <LinearSystemSolverWidget />
  },
  {
    key: "limits",
    label: "Limit explorer",
    strand: "Calculus",
    render: () => <LimitExplorerWidget />
  },
  {
    key: "secant",
    label: "Secant tangent",
    strand: "Calculus",
    render: () => <SecantTangentWidget />
  },
  {
    key: "riemann",
    label: "Riemann sum",
    strand: "Calculus",
    render: () => <RiemannSumWidget />
  },
  {
    key: "implicit",
    label: "Implicit",
    strand: "Calculus",
    render: () => <ImplicitDifferentiationWidget />
  },
  {
    key: "rates",
    label: "Related rates",
    strand: "Calculus",
    render: () => <RelatedRatesWidget />
  },
  {
    key: "line-plane-explorer",
    label: "Lines/planes",
    strand: "Algebra",
    render: () => <FullCourseTopicWidget widgetKey="line-plane-explorer" />
  },
  {
    key: "complex-roots-loci",
    label: "Roots/loci",
    strand: "Algebra",
    render: () => <FullCourseTopicWidget widgetKey="complex-roots-loci" />
  },
  {
    key: "matrix-inverse-determinant",
    label: "Inverse/det",
    strand: "Algebra",
    render: () => <FullCourseTopicWidget widgetKey="matrix-inverse-determinant" />
  },
  {
    key: "function-inequality-refresher",
    label: "Functions",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="function-inequality-refresher" />
  },
  {
    key: "continuity-ivt",
    label: "Continuity",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="continuity-ivt" />
  },
  {
    key: "mvt-optimization",
    label: "MVT",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="mvt-optimization" />
  },
  {
    key: "inverse-function",
    label: "Inverses",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="inverse-function" />
  },
  {
    key: "curve-sketching",
    label: "Curves",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="curve-sketching" />
  },
  {
    key: "integration-technique",
    label: "Integration",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="integration-technique" />
  },
  {
    key: "log-exp",
    label: "Log/exp",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="log-exp" />
  },
  {
    key: "hyperbolic",
    label: "Hyperbolic",
    strand: "Calculus",
    render: () => <FullCourseTopicWidget widgetKey="hyperbolic" />
  },
  {
    key: "maple-sandbox",
    label: "Maple sandbox",
    strand: "Algebra",
    render: () => <FullCourseTopicWidget widgetKey="maple-sandbox" />
  }
];

export function InteractiveLab() {
  const [activeKey, setActiveKey] = React.useState<WidgetKey>("complex");
  const activeWidget = WIDGETS.find((widget) => widget.key === activeKey) ?? WIDGETS[0];

  if (!activeWidget) {
    return null;
  }

  return (
    <section aria-labelledby="interactive-lab-title" className="space-y-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-normal text-primary">
            Stage 3
          </p>
          <h2 id="interactive-lab-title" className="text-2xl font-semibold">
            Interactive Lab
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {activeWidget.strand} - immediate visual feedback - keyboard friendly controls
        </p>
      </div>

      <div
        aria-label="Interactive widgets"
        className="flex gap-2 overflow-x-auto rounded-lg border border-border bg-white/82 p-3 shadow-sm"
        role="tablist"
      >
        {WIDGETS.map((widget) => (
          <button
            aria-selected={widget.key === activeKey}
            className="min-h-11 shrink-0 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground"
            key={widget.key}
            onClick={() => setActiveKey(widget.key)}
            role="tab"
            type="button"
          >
            {widget.label}
          </button>
        ))}
      </div>

      <div role="tabpanel">{activeWidget.render()}</div>
    </section>
  );
}
