"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import {
  type RiemannMode,
  riemannApproximation,
  roundTo
} from "@/lib/widgets/calculations";
import { FunctionPlotPanel, SliderField, WidgetFrame, useWidgetXp } from "../shared";

const MODES: RiemannMode[] = ["left", "right", "midpoint", "trapezoid"];

export function RiemannSumWidget() {
  const [n, setN] = React.useState(6);
  const [mode, setMode] = React.useState<RiemannMode>("left");
  const intervals = Math.max(1, Math.round(n));
  const approximation = riemannApproximation(mode, intervals);
  const error = Math.abs(approximation - 1 / 3);
  const challengeComplete = intervals >= 20 && error < 0.005;
  const widgetXp = useWidgetXp("riemann-sum", 18);

  return (
    <WidgetFrame
      challenge="Reach error below 0.005 by choosing a method and enough rectangles."
      completed={challengeComplete}
      explain={
        <p>
          A Riemann sum approximates <InlineMath latex={"\\int_0^1 x^2\\,dx"} /> by
          summing rectangle areas. The true value is <InlineMath latex="1/3" />.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Riemann Sum"
      xp={18}
    >
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          <FunctionPlotPanel fn="x^2" xDomain={[0, 1]} yDomain={[0, 1.1]} />
          <RiemannSketch mode={mode} n={intervals} />
        </div>
        <div className="space-y-3">
          <SliderField
            label="rectangles"
            max={50}
            min={2}
            onChange={setN}
            step={1}
            value={intervals}
          />
          <fieldset className="grid grid-cols-2 gap-2">
            <legend className="sr-only">Riemann method</legend>
            {MODES.map((candidate) => (
              <button
                aria-pressed={candidate === mode}
                className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium capitalize aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                key={candidate}
                onClick={() => setMode(candidate)}
                type="button"
              >
                {candidate}
              </button>
            ))}
          </fieldset>
          <div className="rounded-md border border-border bg-white p-3 text-sm">
            <p>
              Approximation:{" "}
              <span className="font-mono">{roundTo(approximation, 5)}</span>
            </p>
            <p>
              Error: <span className="font-mono">{roundTo(error, 5)}</span>
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

function RiemannSketch({ mode, n }: { mode: RiemannMode; n: number }) {
  const width = 240 / n;

  return (
    <svg
      aria-label="Riemann rectangles"
      className="h-44 w-full rounded-md border border-border bg-background"
      role="img"
      viewBox="0 0 260 150"
    >
      <line stroke="#1f2937" x1={10} x2={250} y1={130} y2={130} />
      <line stroke="#1f2937" x1={10} x2={10} y1={10} y2={130} />
      {Array.from({ length: n }, (_, index) => {
        const sample =
          mode === "left"
            ? index / n
            : mode === "right"
              ? (index + 1) / n
              : mode === "midpoint"
                ? (index + 0.5) / n
                : index / n;
        const height = sample ** 2 * 110;
        return (
          <rect
            fill="rgba(29,111,105,0.25)"
            height={height}
            key={index}
            stroke="#1d6f69"
            width={width}
            x={10 + index * width}
            y={130 - height}
          />
        );
      })}
      <path
        d="M 10 130 C 80 126, 170 90, 250 20"
        fill="none"
        stroke="#b7791f"
        strokeWidth={3}
      />
    </svg>
  );
}
