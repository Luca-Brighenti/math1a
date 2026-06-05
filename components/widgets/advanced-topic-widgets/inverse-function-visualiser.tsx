"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { inverseDerivative, roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function InverseFunctionVisualiser() {
  const [slope, setSlope] = React.useState(1);
  const inverseSlope = inverseDerivative(slope);
  const completed = slope >= 1.5;
  const xp = useWidgetXp("inverse-function", 15);

  return (
    <WidgetFrame
      challenge="Make the function strictly increasing with slope at least 1.5."
      completed={completed}
      explain={
        <p>
          A one-to-one function has an inverse. The inverse graph is the reflection in{" "}
          <InlineMath latex="y=x" />, and <InlineMath latex="(f^{-1})'(y)=1/f'(x)" />{" "}
          when <InlineMath latex={"f'(x)\\ne0"} />.
        </p>
      }
      onAwardXp={xp.award}
      title="Inverse Function Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn={`${roundTo(slope)}x+1`}
          xDomain={[-3, 3]}
          yDomain={[-4, 6]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Slope m"
            max={3}
            min={0.2}
            onChange={setSlope}
            value={slope}
          />
          <MathBlock latex={`f(x)=${roundTo(slope)}x+1`} />
          <MathBlock latex={`(f^{-1})'(y)=${roundTo(inverseSlope)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}
