"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function LogExpVisualiser() {
  const [x, setX] = React.useState(1);
  const completed = x >= 2;
  const xp = useWidgetXp("log-exp", 15);

  return (
    <WidgetFrame
      challenge="Move x to at least 2 and compare exponential growth with logarithmic growth."
      completed={completed}
      explain={
        <p>
          The natural logarithm and exponential functions are inverses:
          <InlineMath latex={"\\ln(e^x)=x"} /> and <InlineMath latex={"e^{\\ln x}=x"} />.
          Logarithmic differentiation turns powers and products into simpler derivative
          rules.
        </p>
      }
      onAwardXp={xp.award}
      title="Log and Exponential Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn="exp(x)" xDomain={[-2, 3]} yDomain={[-1, 8]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField label="Input x" max={3} min={0.2} onChange={setX} value={x} />
          <MathBlock latex={`e^{${roundTo(x)}}=${roundTo(Math.exp(x))}`} />
          <MathBlock latex={`\\ln(${roundTo(x)})=${roundTo(Math.log(x))}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}
