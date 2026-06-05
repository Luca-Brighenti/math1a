"use client";

import * as React from "react";
import { MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { roundTo } from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function CurveSketchingLab() {
  const [mode, setMode] = React.useState<"cartesian" | "parametric" | "polar">(
    "cartesian"
  );
  const [parameter, setParameter] = React.useState(1);
  const [visited, setVisited] = React.useState(new Set(["cartesian"]));
  const completed = visited.size === 3 && parameter >= 2;
  const xp = useWidgetXp("curve-sketching", 15);
  const fn =
    mode === "cartesian" ? "x^3-3x" : mode === "parametric" ? "sin(x)" : "2*cos(x)";

  function chooseMode(nextMode: "cartesian" | "parametric" | "polar") {
    setMode(nextMode);
    setVisited((previous) => new Set([...previous, nextMode]));
  }

  return (
    <WidgetFrame
      challenge="Visit Cartesian, parametric, and polar modes, then move the parameter to 2."
      completed={completed}
      explain={
        <p>
          Curve sketching combines domain, intercepts, asymptotes, stationary points,
          concavity, and the chosen coordinate description.
        </p>
      }
      onAwardXp={xp.award}
      title="Curve Sketching Lab"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn={fn} xDomain={[-4, 4]} yDomain={[-5, 5]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <div className="grid grid-cols-3 gap-2">
            {(["cartesian", "parametric", "polar"] as const).map((item) => (
              <Button
                key={item}
                onClick={() => chooseMode(item)}
                type="button"
                variant={mode === item ? "default" : "outline"}
              >
                {item}
              </Button>
            ))}
          </div>
          <SliderField
            label="Curve parameter"
            max={3}
            min={0}
            onChange={setParameter}
            value={parameter}
          />
          <MathBlock latex={curveLatex(mode, parameter)} />
        </div>
      </div>
    </WidgetFrame>
  );
}

function curveLatex(mode: "cartesian" | "parametric" | "polar", parameter: number) {
  if (mode === "cartesian") {
    return `y=x^3-3x,\\quad x=${roundTo(parameter)}`;
  }

  if (mode === "parametric") {
    return `x(t)=\\cos t,\\quad y(t)=\\sin t,\\quad t=${roundTo(parameter)}`;
  }

  return `r=2\\cos\\theta,\\quad \\theta=${roundTo(parameter)}`;
}
