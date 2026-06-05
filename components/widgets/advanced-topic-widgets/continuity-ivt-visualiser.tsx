"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function ContinuityIvtVisualiser() {
  const [continuous, setContinuous] = React.useState(true);
  const [rightEndpoint, setRightEndpoint] = React.useState(2);
  const leftValue = -1;
  const rightValue = rightEndpoint ** 2 - 1;
  const bracketsZero = continuous && leftValue <= 0 && rightValue >= 0;
  const completed = bracketsZero && rightEndpoint >= 1.5;
  const xp = useWidgetXp("continuity-ivt", 15);

  return (
    <WidgetFrame
      challenge="Use a continuous graph and an interval whose endpoint values bracket 0."
      completed={completed}
      explain={
        <p>
          The IVT needs continuity on <InlineMath latex="[a,b]" /> and a target value
          between <InlineMath latex="f(a)" /> and <InlineMath latex="f(b)" />. Breaks,
          holes, and jumps invalidate the conclusion.
        </p>
      }
      onAwardXp={xp.award}
      title="Continuity Classifier and IVT Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn={continuous ? "x^2-1" : "1/(x-0.5)"}
          xDomain={[-2, 3]}
          yDomain={[-3, 5]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <Button
            onClick={() => setContinuous((value) => !value)}
            type="button"
            variant={continuous ? "default" : "outline"}
          >
            {continuous ? "Continuous graph" : "Broken graph"}
          </Button>
          <SliderField
            label="Right endpoint b"
            max={3}
            min={0.5}
            onChange={setRightEndpoint}
            value={rightEndpoint}
          />
          <MathBlock
            latex={`f(0)=${leftValue},\\quad f(${roundTo(rightEndpoint)})=${roundTo(rightValue)}`}
          />
          <p className="text-sm">
            IVT conclusion:{" "}
            <strong>{bracketsZero ? "zero guaranteed" : "not guaranteed"}</strong>
          </p>
        </div>
      </div>
    </WidgetFrame>
  );
}
