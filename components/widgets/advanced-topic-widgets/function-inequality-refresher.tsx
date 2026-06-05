"use client";

import * as React from "react";
import { MathBlock } from "@/components/math";
import { roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function FunctionInequalityRefresher() {
  const [testX, setTestX] = React.useState(0);
  const [center, setCenter] = React.useState(1);
  const polynomialValue = (testX - 1) * (testX + 2);
  const completed = testX >= 2.5 && Math.abs(center - 1) <= 0.05;
  const xp = useWidgetXp("function-inequality-refresher", 15);

  return (
    <WidgetFrame
      challenge="Choose a positive test point for (x-1)(x+2) and centre the absolute-value interval at 1."
      completed={completed}
      explain={
        <p>
          Inequalities are controlled by boundary points. Split the real line at zeros
          or undefined points, test signs on each interval, then write the answer in
          interval notation.
        </p>
      }
      onAwardXp={xp.award}
      title="Function and Inequality Refresher"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn="(x-1)(x+2)"
          interval={[center - 2, center + 2]}
          markerX={testX}
          xDomain={[-4, 4]}
          yDomain={[-5, 8]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Test point x"
            max={4}
            min={-4}
            onChange={setTestX}
            value={testX}
          />
          <SliderField
            label="Absolute-value centre a"
            max={3}
            min={-1}
            onChange={setCenter}
            value={center}
          />
          <MathBlock
            latex={`(x-1)(x+2)\\big|_{x=${roundTo(testX)}}=${roundTo(polynomialValue)}`}
          />
          <MathBlock
            latex={`|x-${roundTo(center)}|\\le 2\\Rightarrow x\\in[${roundTo(center - 2)},${roundTo(center + 2)}]`}
          />
        </div>
      </div>
    </WidgetFrame>
  );
}
