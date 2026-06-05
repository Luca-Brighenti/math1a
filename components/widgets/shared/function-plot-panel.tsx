"use client";

import { compile } from "mathjs";
import * as React from "react";

interface FunctionPlotPanelProps {
  fn: string;
  height?: number;
  xDomain?: [number, number];
  yDomain?: [number, number];
  /** When set, draws a tracking dot on the curve at this x value. */
  markerX?: number;
  /** When set, shades the vertical band between these two x values. */
  interval?: [number, number];
}

const VIEW_WIDTH = 320;
const SAMPLE_COUNT = 200;

/**
 * Lightweight self-contained function plotter. It samples the expression with
 * mathjs and draws a plain SVG curve — no external charting library — so the
 * interactive panel renders reliably inside every lesson widget.
 */
export function FunctionPlotPanel({
  fn,
  height = 220,
  xDomain = [-2, 2],
  yDomain = [-2, 2],
  markerX,
  interval
}: FunctionPlotPanelProps) {
  const [xMin, xMax] = xDomain;
  const [yMin, yMax] = yDomain;

  const { segments, marker } = React.useMemo(() => {
    let compiled: { evaluate: (scope: { x: number }) => unknown };
    try {
      compiled = compile(fn);
    } catch {
      return { segments: [] as string[], marker: null as null | [number, number] };
    }

    const evalAt = (x: number) => {
      try {
        return Number(compiled.evaluate({ x }));
      } catch {
        return Number.NaN;
      }
    };
    const toPx = (x: number) => ((x - xMin) / (xMax - xMin)) * VIEW_WIDTH;
    const toPy = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height;

    const built: string[] = [];
    let run: string[] = [];
    for (let index = 0; index <= SAMPLE_COUNT; index += 1) {
      const x = xMin + ((xMax - xMin) * index) / SAMPLE_COUNT;
      const y = evalAt(x);
      // Break the polyline at discontinuities or vertical asymptotes.
      if (!Number.isFinite(y) || y < yMin || y > yMax) {
        if (run.length > 1) {
          built.push(run.join(" "));
        }
        run = [];
        continue;
      }
      run.push(`${toPx(x).toFixed(1)},${toPy(y).toFixed(1)}`);
    }
    if (run.length > 1) {
      built.push(run.join(" "));
    }

    let markerPoint: null | [number, number] = null;
    if (markerX !== undefined && markerX >= xMin && markerX <= xMax) {
      const my = evalAt(markerX);
      if (Number.isFinite(my)) {
        markerPoint = [toPx(markerX), Math.max(0, Math.min(height, toPy(my)))];
      }
    }

    return { segments: built, marker: markerPoint };
  }, [fn, height, xMin, xMax, yMin, yMax, markerX]);

  const axisX = ((0 - xMin) / (xMax - xMin)) * VIEW_WIDTH;
  const axisY = height - ((0 - yMin) / (yMax - yMin)) * height;
  const gridX: number[] = [];
  for (let value = Math.ceil(xMin); value <= Math.floor(xMax); value += 1) {
    gridX.push(((value - xMin) / (xMax - xMin)) * VIEW_WIDTH);
  }
  const gridY: number[] = [];
  for (let value = Math.ceil(yMin); value <= Math.floor(yMax); value += 1) {
    gridY.push(height - ((value - yMin) / (yMax - yMin)) * height);
  }

  let band: { start: number; width: number } | null = null;
  if (interval) {
    const clampX = (value: number) =>
      Math.max(0, Math.min(VIEW_WIDTH, ((value - xMin) / (xMax - xMin)) * VIEW_WIDTH));
    const start = clampX(Math.min(interval[0], interval[1]));
    const end = clampX(Math.max(interval[0], interval[1]));
    band = { start, width: Math.max(0, end - start) };
  }

  return (
    <div
      aria-label={`Plot of ${fn}`}
      className="overflow-hidden rounded-md border-2 border-rim bg-white shadow-hard-sm"
      role="img"
    >
      <svg
        className="block w-full"
        height={height}
        preserveAspectRatio="none"
        viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
        width={VIEW_WIDTH}
      >
        {band ? (
          <rect
            className="fill-accent/25"
            height={height}
            width={band.width}
            x={band.start}
            y={0}
          />
        ) : null}
        {gridX.map((px) => (
          <line
            className="stroke-rim/10"
            key={`gx-${px}`}
            x1={px}
            x2={px}
            y1={0}
            y2={height}
          />
        ))}
        {gridY.map((py) => (
          <line
            className="stroke-rim/10"
            key={`gy-${py}`}
            x1={0}
            x2={VIEW_WIDTH}
            y1={py}
            y2={py}
          />
        ))}
        {0 >= yMin && 0 <= yMax ? (
          <line
            className="stroke-rim/45"
            x1={0}
            x2={VIEW_WIDTH}
            y1={axisY}
            y2={axisY}
          />
        ) : null}
        {0 >= xMin && 0 <= xMax ? (
          <line className="stroke-rim/45" x1={axisX} x2={axisX} y1={0} y2={height} />
        ) : null}
        {segments.length === 0 ? (
          <text
            className="fill-ink-muted"
            fontSize="11"
            textAnchor="middle"
            x={VIEW_WIDTH / 2}
            y={height / 2}
          >
            Plot unavailable
          </text>
        ) : (
          segments.map((points, index) => (
            <polyline
              fill="none"
              key={`seg-${index}`}
              points={points}
              stroke="#1d6f69"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
            />
          ))
        )}
        {marker ? (
          <g>
            <line
              className="stroke-accent"
              strokeDasharray="3 3"
              x1={marker[0]}
              x2={marker[0]}
              y1={0}
              y2={height}
            />
            <circle
              className="fill-primary stroke-white"
              cx={marker[0]}
              cy={marker[1]}
              r={5}
              strokeWidth={2}
            />
          </g>
        ) : null}
      </svg>
    </div>
  );
}
