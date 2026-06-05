"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { mvtTangentSlopeForSquare, roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function MvtOptimisationExplorer() {
  const [c, setC] = React.useState(0.4);
  const secantSlope = 2;
  const tangentSlope = mvtTangentSlopeForSquare(c);
  const completed = Math.abs(tangentSlope - secantSlope) <= 0.05;
  const xp = useWidgetXp("mvt-optimization", 15);

  return (
    <WidgetFrame
      challenge="Move c until the tangent slope equals the secant slope on [0,2]."
      completed={completed}
      explain={
        <p>
          The MVT says some <InlineMath latex={"c\\in(a,b)"} /> satisfies{" "}
          <InlineMath latex={"f'(c)=\\frac{f(b)-f(a)}{b-a}"} />. Optimisation then
          combines critical points and endpoints.
        </p>
      }
      onAwardXp={xp.award}
      title="MVT and Optimisation Explorer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn="x^2" xDomain={[-0.5, 2.5]} yDomain={[-0.5, 5]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField label="Candidate c" max={2} min={0} onChange={setC} value={c} />
          <MathBlock latex={`\\frac{f(2)-f(0)}{2-0}=${secantSlope}`} />
          <MathBlock latex={`f'(${roundTo(c)})=${roundTo(tangentSlope)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}
