"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { roundTo, secantSlopeForSquare } from "@/lib/widgets/calculations";
import { FunctionPlotPanel, SliderField, WidgetFrame, useWidgetXp } from "../shared";

export function SecantTangentWidget() {
  const [h, setH] = React.useState(1);
  const slope = secantSlopeForSquare(1, h);
  const challengeComplete = h <= 0.1;
  const widgetXp = useWidgetXp("secant-tangent", 16);

  return (
    <WidgetFrame
      challenge="Drag h below 0.10 and watch the secant slope approach 2."
      completed={challengeComplete}
      explain={
        <p>
          The derivative is the limiting slope of secant lines. For{" "}
          <InlineMath latex="f(x)=x^2" /> at <InlineMath latex="x=1" />, the secant
          slope is <InlineMath latex="2+h" />, which tends to 2.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Secant to Tangent"
      xp={16}
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <FunctionPlotPanel fn="x^2" xDomain={[-0.5, 3]} yDomain={[0, 7]} />
        <div className="space-y-3">
          <SliderField
            label="h"
            max={2}
            min={0.05}
            onChange={setH}
            step={0.05}
            value={h}
          />
          <div className="rounded-md border border-border bg-white p-3 text-sm">
            <p>
              Secant slope: <span className="font-mono">{roundTo(slope, 3)}</span>
            </p>
            <p>
              Tangent slope: <span className="font-mono">2</span>
            </p>
            <p className="mt-2 text-muted-foreground">
              Points: <InlineMath latex="(1,1)" /> and{" "}
              <InlineMath latex={`(${roundTo(1 + h)},${roundTo((1 + h) ** 2)})`} />.
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
