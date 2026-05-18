"use client";

import * as React from "react";
import { ComplexPlaneWidget } from "./complex-plane";
import { ImplicitDifferentiationWidget } from "./implicit-differentiation";
import { LimitExplorerWidget } from "./limit-explorer";
import { LinearSystemSolverWidget } from "./linear-system-solver";
import { MatrixTransformerWidget } from "./matrix-transformer";
import { RelatedRatesWidget } from "./related-rates";
import { RiemannSumWidget } from "./riemann-sum";
import { SecantTangentWidget } from "./secant-tangent";
import { VectorPlaygroundWidget } from "./vector-playground";

type WidgetKey =
  | "complex"
  | "vectors"
  | "matrix"
  | "systems"
  | "limits"
  | "secant"
  | "riemann"
  | "implicit"
  | "rates";

interface WidgetDefinition {
  key: WidgetKey;
  label: string;
  strand: "Algebra" | "Calculus";
  render: () => React.ReactNode;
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
