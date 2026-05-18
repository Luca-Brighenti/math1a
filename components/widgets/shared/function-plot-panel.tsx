"use client";

import * as React from "react";

interface FunctionPlotPanelProps {
  fn: string;
  height?: number;
  xDomain?: [number, number];
  yDomain?: [number, number];
}

export function FunctionPlotPanel({
  fn,
  height = 220,
  xDomain = [-2, 2],
  yDomain = [-2, 2]
}: FunctionPlotPanelProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let cancelled = false;

    async function renderPlot() {
      const element = ref.current;
      if (!element) {
        return;
      }

      const { default: functionPlot } = await import("function-plot");
      if (cancelled) {
        return;
      }

      element.innerHTML = "";
      functionPlot({
        target: element,
        width: Math.max(280, element.clientWidth),
        height,
        grid: true,
        disableZoom: true,
        xAxis: { domain: xDomain },
        yAxis: { domain: yDomain },
        data: [{ fn, color: "#1d6f69" }]
      });
    }

    void renderPlot();

    return () => {
      cancelled = true;
    };
  }, [fn, height, xDomain, yDomain]);

  return (
    <div
      aria-label={`Plot of ${fn}`}
      className="min-h-[220px] overflow-hidden rounded-md border border-border bg-white"
      ref={ref}
      role="img"
    />
  );
}
