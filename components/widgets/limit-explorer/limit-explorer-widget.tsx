"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { limitLinearDelta, roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel, SliderField, WidgetFrame, useWidgetXp } from "../shared";

export function LimitExplorerWidget() {
  const [epsilon, setEpsilon] = React.useState(0.8);
  const delta = limitLinearDelta(epsilon, 2);
  const challengeComplete = Math.abs(epsilon - 0.4) < 0.01;
  const widgetXp = useWidgetXp("limit-explorer", 18);

  return (
    <WidgetFrame
      challenge="Set epsilon to 0.40 and read off the largest valid delta."
      completed={challengeComplete}
      explain={
        <p>
          For <InlineMath latex="f(x)=2x+1" />, keeping{" "}
          <InlineMath latex={"|f(x)-3|<\\epsilon"} /> is the same as{" "}
          <InlineMath latex={"2|x-1|<\\epsilon"} />, so the largest safe delta is{" "}
          <InlineMath latex={"\\delta=\\epsilon/2"} />.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Limit Explorer"
      xp={18}
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="space-y-3">
          <FunctionPlotPanel fn="2*x+1" xDomain={[-0.5, 2.5]} yDomain={[0, 6]} />
          <div className="rounded-md border border-border bg-background p-3">
            <EpsilonDeltaSketch delta={delta} epsilon={epsilon} />
          </div>
        </div>
        <div className="space-y-3">
          <SliderField
            label="epsilon"
            max={1.5}
            min={0.1}
            onChange={setEpsilon}
            step={0.1}
            value={epsilon}
          />
          <div className="rounded-md border border-border bg-white p-3 text-sm">
            <p>
              Largest <InlineMath latex={"\\delta"} />:{" "}
              <span className="font-mono">{roundTo(delta, 3)}</span>
            </p>
            <p className="mt-2 text-muted-foreground">
              Target point: <InlineMath latex="a=1" />, <InlineMath latex="L=3" />.
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

function EpsilonDeltaSketch({ delta, epsilon }: { delta: number; epsilon: number }) {
  const xLeft = 130 - delta * 80;
  const xRight = 130 + delta * 80;
  const yTop = 90 - epsilon * 35;
  const yBottom = 90 + epsilon * 35;

  return (
    <svg
      aria-label="epsilon delta bands"
      className="h-44 w-full"
      role="img"
      viewBox="0 0 260 150"
    >
      <rect
        fill="rgba(245,158,11,0.18)"
        height={Math.max(0, yBottom - yTop)}
        width={260}
        x={0}
        y={yTop}
      />
      <rect
        fill="rgba(29,111,105,0.18)"
        height={150}
        width={Math.max(0, xRight - xLeft)}
        x={xLeft}
        y={0}
      />
      <line stroke="#1f2937" x1={0} x2={260} y1={90} y2={90} />
      <line stroke="#1f2937" x1={130} x2={130} y1={0} y2={150} />
      <line stroke="#1d6f69" strokeWidth={3} x1={20} x2={235} y1={143} y2={16} />
      <circle cx={130} cy={90} fill="#1d6f69" r={5} />
    </svg>
  );
}
