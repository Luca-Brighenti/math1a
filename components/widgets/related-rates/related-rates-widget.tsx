"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { relatedRatesLadderDyDt, roundTo } from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared";

export function RelatedRatesWidget() {
  const [x, setX] = React.useState(2.5);
  const [dxDt, setDxDt] = React.useState(1);
  const { y, dyDt } = relatedRatesLadderDyDt(x, dxDt, 5);
  const challengeComplete = Math.abs(x - 3) < 0.05 && Math.abs(dxDt - 1) < 0.05;
  const widgetXp = useWidgetXp("related-rates", 16);

  return (
    <WidgetFrame
      challenge="Set x = 3 and dx/dt = 1 to recover dy/dt = -3/4."
      completed={challengeComplete}
      explain={
        <p>
          The ladder length is fixed, so <InlineMath latex="x^2+y^2=25" />.
          Differentiating gives{" "}
          <InlineMath latex={"2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0"} />, hence{" "}
          <InlineMath latex={"\\frac{dy}{dt}=-(x/y)\\frac{dx}{dt}"} />.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Related Rates"
      xp={16}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(260px,360px)_1fr]">
        <LadderScene x={x} y={y} />
        <div className="space-y-3">
          <SliderField
            label="x position"
            max={4.8}
            min={0.5}
            onChange={setX}
            step={0.05}
            value={x}
          />
          <SliderField
            label="dx/dt"
            max={2}
            min={0.1}
            onChange={setDxDt}
            step={0.05}
            value={dxDt}
          />
          <div className="rounded-md border border-border bg-white p-3 text-sm">
            <p>
              <InlineMath latex="y" /> ={" "}
              <span className="font-mono">{roundTo(y, 3)}</span>
            </p>
            <p>
              <InlineMath latex="dy/dt" /> ={" "}
              <span className="font-mono">{roundTo(dyDt, 3)}</span>
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

function LadderScene({ x, y }: { x: number; y: number }) {
  const floorX = 30 + x * 48;
  const wallY = 230 - y * 40;

  return (
    <svg
      aria-label="ladder related rates scene"
      className="h-72 w-full rounded-md border border-border bg-background"
      role="img"
      viewBox="0 0 290 250"
    >
      <line stroke="#1f2937" strokeWidth={4} x1={30} x2={30} y1={20} y2={230} />
      <line stroke="#1f2937" strokeWidth={4} x1={30} x2={270} y1={230} y2={230} />
      <line
        stroke="#1d6f69"
        strokeLinecap="round"
        strokeWidth={8}
        x1={30}
        x2={floorX}
        y1={wallY}
        y2={230}
      />
      <circle cx={floorX} cy={230} fill="#b7791f" r={8} />
      <circle cx={30} cy={wallY} fill="#1d6f69" r={8} />
      <text className="fill-foreground text-xs" x={floorX - 14} y={222}>
        x
      </text>
      <text className="fill-foreground text-xs" x={38} y={wallY + 4}>
        y
      </text>
    </svg>
  );
}
