"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Shared interactive coordinate-plane lab for the bespoke lesson simulators.
 *
 * It owns the math <-> screen transform, axes, and grid, and exposes that
 * transform through {@link usePlane} so child handles (draggable points, vector
 * arrows, curves) can position themselves and convert pointer events back into
 * math coordinates. The SVG keeps equal units on both axes (square aspect) so
 * angles and right angles read correctly.
 */

const DEFAULT_VIEW_W = 360;

export interface PlaneTransform {
  toPx: (x: number) => number;
  toPy: (y: number) => number;
  viewW: number;
  viewH: number;
  xDomain: [number, number];
  yDomain: [number, number];
}

const PlaneContext = React.createContext<PlaneTransform | null>(null);

export function usePlane(): PlaneTransform {
  const ctx = React.useContext(PlaneContext);
  if (!ctx) {
    throw new Error("usePlane must be used inside <PlaneCanvas>");
  }
  return ctx;
}

interface PlaneCanvasProps {
  ariaLabel: string;
  children: React.ReactNode;
  className?: string;
  gridStep?: number;
  showGrid?: boolean;
  viewWidth?: number;
  xDomain?: [number, number];
  yDomain?: [number, number];
}

export function PlaneCanvas({
  ariaLabel,
  children,
  className,
  gridStep = 1,
  showGrid = true,
  viewWidth = DEFAULT_VIEW_W,
  xDomain = [-6, 6],
  yDomain = [-6, 6]
}: PlaneCanvasProps) {
  const [xMin, xMax] = xDomain;
  const [yMin, yMax] = yDomain;

  const viewW = viewWidth;
  // Keep one math unit the same number of pixels on both axes.
  const pxPerUnit = viewW / (xMax - xMin);
  const viewH = Math.max(1, Math.round(pxPerUnit * (yMax - yMin)));

  const transform = React.useMemo<PlaneTransform>(() => {
    const toPx = (x: number) => ((x - xMin) / (xMax - xMin)) * viewW;
    const toPy = (y: number) => viewH - ((y - yMin) / (yMax - yMin)) * viewH;
    return { toPx, toPy, viewW, viewH, xDomain, yDomain };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [xMin, xMax, yMin, yMax, viewW, viewH]);

  const gridLinesX: number[] = [];
  for (let v = Math.ceil(xMin / gridStep) * gridStep; v <= xMax; v += gridStep) {
    gridLinesX.push(v);
  }
  const gridLinesY: number[] = [];
  for (let v = Math.ceil(yMin / gridStep) * gridStep; v <= yMax; v += gridStep) {
    gridLinesY.push(v);
  }

  const axisX = transform.toPx(0);
  const axisY = transform.toPy(0);

  return (
    <PlaneContext.Provider value={transform}>
      <svg
        aria-label={ariaLabel}
        className={cn("block h-auto w-full touch-none select-none", className)}
        role="img"
        viewBox={`0 0 ${viewW} ${viewH}`}
      >
        <defs>
          <marker
            id="plane-arrow"
            markerHeight="7"
            markerWidth="7"
            orient="auto-start-reverse"
            refX="5.5"
            refY="3.5"
          >
            <path d="M0,0 L7,3.5 L0,7 Z" className="fill-current" />
          </marker>
        </defs>
        <rect className="fill-white" height={viewH} width={viewW} x={0} y={0} />
        {showGrid
          ? gridLinesX.map((v) => (
              <line
                className="stroke-rim/10"
                key={`gx-${v}`}
                x1={transform.toPx(v)}
                x2={transform.toPx(v)}
                y1={0}
                y2={viewH}
              />
            ))
          : null}
        {showGrid
          ? gridLinesY.map((v) => (
              <line
                className="stroke-rim/10"
                key={`gy-${v}`}
                x1={0}
                x2={viewW}
                y1={transform.toPy(v)}
                y2={transform.toPy(v)}
              />
            ))
          : null}
        {0 >= yMin && 0 <= yMax ? (
          <line className="stroke-rim/40" x1={0} x2={viewW} y1={axisY} y2={axisY} />
        ) : null}
        {0 >= xMin && 0 <= xMax ? (
          <line className="stroke-rim/40" x1={axisX} x2={axisX} y1={0} y2={viewH} />
        ) : null}
        {children}
      </svg>
    </PlaneContext.Provider>
  );
}

interface DraggablePointProps {
  ariaLabel?: string;
  className?: string;
  clamp?: (x: number, y: number) => { x: number; y: number };
  color?: string;
  label?: string;
  onChange: (x: number, y: number) => void;
  r?: number;
  x: number;
  y: number;
}

/**
 * A circular handle the learner can drag. Reports new positions in math
 * coordinates via {@link DraggablePointProps.onChange}, optionally clamped.
 */
export function DraggablePoint({
  ariaLabel,
  className,
  clamp,
  color = "fill-primary",
  label,
  onChange,
  r = 7,
  x,
  y
}: DraggablePointProps) {
  const { toPx, toPy, viewW, viewH, xDomain, yDomain } = usePlane();
  const dragging = React.useRef(false);

  // Read the owning <svg> from the event (not a render-phase ref) and convert
  // the pointer position into math coordinates.
  const update = (target: SVGGElement, clientX: number, clientY: number) => {
    const svg = target.ownerSVGElement ?? target;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const vx = ((clientX - rect.left) / rect.width) * viewW;
    const vy = ((clientY - rect.top) / rect.height) * viewH;
    const mathX = xDomain[0] + (vx / viewW) * (xDomain[1] - xDomain[0]);
    const mathY = yDomain[0] + ((viewH - vy) / viewH) * (yDomain[1] - yDomain[0]);
    const clamped = clamp ? clamp(mathX, mathY) : { x: mathX, y: mathY };
    onChange(clamped.x, clamped.y);
  };

  return (
    <g
      aria-label={ariaLabel}
      className={cn("cursor-grab active:cursor-grabbing", className)}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        dragging.current = true;
        update(event.currentTarget, event.clientX, event.clientY);
      }}
      onPointerMove={(event) => {
        if (dragging.current) {
          update(event.currentTarget, event.clientX, event.clientY);
        }
      }}
      onPointerUp={(event) => {
        dragging.current = false;
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
          // Pointer capture may already be released; ignore.
        }
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <circle cx={toPx(x)} cy={toPy(y)} fill="transparent" r={Math.max(r + 10, 16)} />
      <circle
        className={cn(color, "stroke-white")}
        cx={toPx(x)}
        cy={toPy(y)}
        r={r}
        strokeWidth={2}
      />
      {label ? (
        <text
          className="pointer-events-none fill-rim font-mono text-[11px] font-bold"
          x={toPx(x) + r + 3}
          y={toPy(y) - r - 2}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

interface VectorArrowProps {
  className?: string;
  headX: number;
  headY: number;
  label?: string;
  tailX?: number;
  tailY?: number;
  width?: number;
}

/** A straight arrow from a tail to a head point, drawn in the theme colour. */
export function VectorArrow({
  className = "stroke-primary text-primary",
  headX,
  headY,
  label,
  tailX = 0,
  tailY = 0,
  width = 2.5
}: VectorArrowProps) {
  const { toPx, toPy } = usePlane();
  const x1 = toPx(tailX);
  const y1 = toPy(tailY);
  const x2 = toPx(headX);
  const y2 = toPy(headY);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <g className={className}>
      <line
        markerEnd="url(#plane-arrow)"
        strokeLinecap="round"
        strokeWidth={width}
        x1={x1}
        x2={x2}
        y1={y1}
        y2={y2}
      />
      {label ? (
        <text className="fill-current font-mono text-[12px] font-bold" x={mx + 6} y={my - 6}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

interface PlaneCircleProps {
  className?: string;
  cx?: number;
  cy?: number;
  dashed?: boolean;
  r: number;
  width?: number;
}

/** A circle of math-space radius `r` centred at (cx, cy). */
export function PlaneCircle({
  className = "fill-none stroke-accent",
  cx = 0,
  cy = 0,
  dashed = false,
  r,
  width = 1.5
}: PlaneCircleProps) {
  const { toPx, toPy } = usePlane();
  const pr = Math.abs(toPx(cx + r) - toPx(cx));
  return (
    <circle
      className={className}
      cx={toPx(cx)}
      cy={toPy(cy)}
      r={pr}
      strokeDasharray={dashed ? "4 3" : undefined}
      strokeWidth={width}
    />
  );
}

interface PlaneArcProps {
  className?: string;
  cx?: number;
  cy?: number;
  /** Start and end angles in radians (math convention, CCW from +x axis). */
  from: number;
  to: number;
  r: number;
  width?: number;
}

/** A circular arc, sampled as a polyline so screen orientation is unambiguous. */
export function PlaneArc({
  className = "fill-none stroke-review",
  cx = 0,
  cy = 0,
  from,
  to,
  r,
  width = 2
}: PlaneArcProps) {
  const { toPx, toPy } = usePlane();
  const steps = 32;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const a = from + ((to - from) * i) / steps;
    pts.push(`${toPx(cx + r * Math.cos(a)).toFixed(1)},${toPy(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <polyline className={className} fill="none" points={pts.join(" ")} strokeWidth={width} />
  );
}

interface PlanePolygonProps {
  className?: string;
  /** Math-coordinate corners; converted to screen space internally. */
  points: Array<[number, number]>;
  width?: number;
}

/** A filled polygon (e.g. a parallelogram or shaded region) in math space. */
export function PlanePolygon({
  className = "fill-accent/25 stroke-accent",
  points,
  width = 1.5
}: PlanePolygonProps) {
  const { toPx, toPy } = usePlane();
  if (points.length < 3) {
    return null;
  }
  const d = points.map(([x, y]) => `${toPx(x).toFixed(1)},${toPy(y).toFixed(1)}`).join(" ");
  return <polygon className={className} points={d} strokeWidth={width} />;
}

interface FunctionCurveProps {
  className?: string;
  f: (x: number) => number;
  samples?: number;
  width?: number;
  /** Optional sub-range; defaults to the full x domain. */
  xMax?: number;
  xMin?: number;
}

/**
 * Samples a plain JS function over the x domain and draws it, breaking the
 * polyline at non-finite values or vertical asymptotes so rational/piecewise
 * functions render cleanly.
 */
export function FunctionCurve({
  className = "stroke-primary",
  f,
  samples = 240,
  width = 2.5,
  xMax,
  xMin
}: FunctionCurveProps) {
  const { toPx, toPy, xDomain, yDomain } = usePlane();
  const lo = xMin ?? xDomain[0];
  const hi = xMax ?? xDomain[1];
  const guard = (yDomain[1] - yDomain[0]) * 0.5;
  const yLo = yDomain[0] - guard;
  const yHi = yDomain[1] + guard;

  const segments: string[][] = [];
  let run: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const x = lo + ((hi - lo) * i) / samples;
    let y: number;
    try {
      y = f(x);
    } catch {
      y = Number.NaN;
    }
    if (!Number.isFinite(y) || y < yLo || y > yHi) {
      if (run.length > 1) segments.push(run);
      run = [];
      continue;
    }
    run.push(`${toPx(x).toFixed(1)},${toPy(y).toFixed(1)}`);
  }
  if (run.length > 1) segments.push(run);

  return (
    <>
      {segments.map((pts, index) => (
        <polyline
          className={className}
          fill="none"
          key={index}
          points={pts.join(" ")}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={width}
        />
      ))}
    </>
  );
}

interface PlanePolylineProps {
  className?: string;
  /** Math-coordinate points; converted to screen space internally. */
  points: Array<[number, number]>;
  width?: number;
}

/** A polyline through math-coordinate points (e.g. a sampled curve). */
export function PlanePolyline({
  className = "stroke-primary",
  points,
  width = 2.5
}: PlanePolylineProps) {
  const { toPx, toPy } = usePlane();
  if (points.length < 2) {
    return null;
  }
  const d = points.map(([x, y]) => `${toPx(x).toFixed(1)},${toPy(y).toFixed(1)}`).join(" ");
  return (
    <polyline
      className={className}
      fill="none"
      points={d}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={width}
    />
  );
}
