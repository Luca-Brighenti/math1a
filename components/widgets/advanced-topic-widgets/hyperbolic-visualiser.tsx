"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import {
  cosh,
  hyperbolicIdentityError,
  roundTo,
  sinh,
  tanh
} from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function HyperbolicVisualiser() {
  const [x, setX] = React.useState(1);
  const completed = x >= 1.5 && Math.abs(hyperbolicIdentityError(x)) < 1e-9;
  const xp = useWidgetXp("hyperbolic", 15);

  return (
    <WidgetFrame
      challenge="Move x past 1.5 and verify cosh squared minus sinh squared stays equal to 1."
      completed={completed}
      explain={
        <p>
          Hyperbolic functions are built from exponentials:
          <InlineMath latex={"\\sinh x=(e^x-e^{-x})/2"} /> and{" "}
          <InlineMath latex={"\\cosh x=(e^x+e^{-x})/2"} />. The core identity is{" "}
          <InlineMath latex={"\\cosh^2x-\\sinh^2x=1"} />.
        </p>
      }
      onAwardXp={xp.award}
      title="Hyperbolic Function Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn="(exp(x)+exp(-x))/2"
          xDomain={[-3, 3]}
          yDomain={[-1, 6]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField label="Input x" max={3} min={0} onChange={setX} value={x} />
          <MathBlock latex={`\\sinh(${roundTo(x)})=${roundTo(sinh(x))}`} />
          <MathBlock latex={`\\cosh(${roundTo(x)})=${roundTo(cosh(x))}`} />
          <MathBlock latex={`\\tanh(${roundTo(x)})=${roundTo(tanh(x))}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}
