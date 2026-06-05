"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * A lightweight isometric 3D scene for the vector-geometry simulators that are
 * genuinely three-dimensional (scalar triple product, planes in R^3). It draws
 * x/y/z axes in an isometric projection and exposes {@link useIso} so child
 * vectors and faces can project their math points. Interaction is via sliders
 * in the host widget (not drag), so the projection only needs to go one way.
 */

export type Vec3 = [number, number, number];

const ISO_ANGLE = Math.PI / 6; // 30 degrees
const COS = Math.cos(ISO_ANGLE);
const SIN = Math.sin(ISO_ANGLE);

export interface IsoTransform {
  project: (p: Vec3) => [number, number];
  viewW: number;
  viewH: number;
}

const IsoContext = React.createContext<IsoTransform | null>(null);

export function useIso(): IsoTransform {
  const ctx = React.useContext(IsoContext);
  if (!ctx) {
    throw new Error("useIso must be used inside <IsoCanvas>");
  }
  return ctx;
}

interface IsoCanvasProps {
  ariaLabel: string;
  axisLength?: number;
  children: React.ReactNode;
  className?: string;
  scale?: number;
}

export function IsoCanvas({
  ariaLabel,
  axisLength = 4,
  children,
  className,
  scale = 34
}: IsoCanvasProps) {
  const viewW = 360;
  const viewH = 320;
  const cx = viewW / 2;
  const cy = viewH / 2 + 30;

  const transform = React.useMemo<IsoTransform>(() => {
    const project = ([x, y, z]: Vec3): [number, number] => [
      cx + scale * (x - z) * COS,
      cy - scale * (y + (x + z) * SIN)
    ];
    return { project, viewW, viewH };
  }, [cx, cy, scale]);

  const O = transform.project([0, 0, 0]);
  const X = transform.project([axisLength, 0, 0]);
  const Y = transform.project([0, axisLength, 0]);
  const Z = transform.project([0, 0, axisLength]);

  return (
    <IsoContext.Provider value={transform}>
      <svg
        aria-label={ariaLabel}
        className={cn("block h-auto w-full touch-none select-none", className)}
        role="img"
        viewBox={`0 0 ${viewW} ${viewH}`}
      >
        <defs>
          <marker
            id="iso-arrow"
            markerHeight="7"
            markerWidth="7"
            orient="auto-start-reverse"
            refX="5.5"
            refY="3.5"
          >
            <path className="fill-current" d="M0,0 L7,3.5 L0,7 Z" />
          </marker>
        </defs>
        <rect className="fill-white" height={viewH} width={viewW} x={0} y={0} />
        {(
          [
            [X, "x", "stroke-rim/40 text-rim"],
            [Y, "y", "stroke-rim/40 text-rim"],
            [Z, "z", "stroke-rim/40 text-rim"]
          ] as const
        ).map(([end, label, klass]) => (
          <g className={klass} key={label}>
            <line
              strokeDasharray="2 3"
              strokeWidth={1.5}
              x1={O[0]}
              x2={end[0]}
              y1={O[1]}
              y2={end[1]}
            />
            <text className="fill-current font-mono text-[11px]" x={end[0] + 3} y={end[1]}>
              {label}
            </text>
          </g>
        ))}
        {children}
      </svg>
    </IsoContext.Provider>
  );
}

export function IsoVector({
  className = "stroke-primary text-primary",
  label,
  tail = [0, 0, 0],
  tip,
  width = 2.5
}: {
  className?: string;
  label?: string;
  tail?: Vec3;
  tip: Vec3;
  width?: number;
}) {
  const { project } = useIso();
  const [x1, y1] = project(tail);
  const [x2, y2] = project(tip);
  return (
    <g className={className}>
      <line
        markerEnd="url(#iso-arrow)"
        strokeLinecap="round"
        strokeWidth={width}
        x1={x1}
        x2={x2}
        y1={y1}
        y2={y2}
      />
      {label ? (
        <text className="fill-current font-mono text-[12px] font-bold" x={x2 + 5} y={y2 - 4}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** A filled quadrilateral face from four math-space corners. */
export function IsoFace({
  className = "fill-accent/25 stroke-accent",
  corners,
  width = 1.5
}: {
  className?: string;
  corners: [Vec3, Vec3, Vec3, Vec3];
  width?: number;
}) {
  const { project } = useIso();
  const points = corners
    .map((corner) => {
      const [px, py] = project(corner);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");
  return <polygon className={className} points={points} strokeWidth={width} />;
}
