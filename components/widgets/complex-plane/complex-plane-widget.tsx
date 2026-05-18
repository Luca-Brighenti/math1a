"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { complexPolar, multiplyComplex, roundTo } from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared";

const SCALE = 32;
const ORIGIN = 120;
const MULTIPLIER = { x: 0.5, y: 1 };

export function ComplexPlaneWidget() {
  const [point, setPoint] = React.useState({ x: 2, y: 1 });
  const svgRef = React.useRef<SVGSVGElement>(null);
  const product = multiplyComplex(point, MULTIPLIER);
  const polar = complexPolar(point);
  const challengeComplete =
    Math.abs(point.x - 3) < 0.08 && Math.abs(point.y - 4) < 0.08;
  const widgetXp = useWidgetXp("complex-plane", 18);

  function updateFromPointer(event: React.PointerEvent<SVGSVGElement>) {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }

    const x = ((event.clientX - rect.left) / rect.width) * 240;
    const y = ((event.clientY - rect.top) / rect.height) * 240;
    setPoint({
      x: roundTo((x - ORIGIN) / SCALE, 2),
      y: roundTo((ORIGIN - y) / SCALE, 2)
    });
  }

  return (
    <WidgetFrame
      challenge="Drag z to 3 + 4i, then claim the XP."
      completed={challengeComplete}
      explain={
        <p>
          Multiplication in polar form multiplies moduli and adds arguments. The green
          point shows <InlineMath latex="z" />, while the amber point shows{" "}
          <InlineMath latex="(0.5+i)z" /> as a visible rotation and scale.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Complex Number Plane"
      xp={18}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(240px,320px)_1fr]">
        <svg
          aria-label="Draggable Argand diagram"
          className="aspect-square w-full touch-none rounded-md border border-border bg-background"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromPointer(event);
          }}
          onPointerMove={(event) => {
            if (event.buttons === 1) {
              updateFromPointer(event);
            }
          }}
          ref={svgRef}
          role="img"
          viewBox="0 0 240 240"
        >
          {Array.from({ length: 9 }, (_, index) => {
            const position = index * 30;
            return (
              <g key={position}>
                <line
                  className="stroke-border"
                  x1={position}
                  x2={position}
                  y1={0}
                  y2={240}
                />
                <line
                  className="stroke-border"
                  x1={0}
                  x2={240}
                  y1={position}
                  y2={position}
                />
              </g>
            );
          })}
          <line className="stroke-foreground" x1={0} x2={240} y1={ORIGIN} y2={ORIGIN} />
          <line className="stroke-foreground" x1={ORIGIN} x2={ORIGIN} y1={0} y2={240} />
          <VectorArrow color="#1d6f69" point={point} />
          <VectorArrow color="#b7791f" point={product} />
          <circle
            className="fill-primary stroke-white"
            cx={ORIGIN + point.x * SCALE}
            cy={ORIGIN - point.y * SCALE}
            r={8}
            strokeWidth={2}
          />
        </svg>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <SliderField
              label="Real part"
              max={4}
              min={-4}
              onChange={(x) => setPoint({ ...point, x })}
              value={point.x}
            />
            <SliderField
              label="Imaginary part"
              max={4}
              min={-4}
              onChange={(y) => setPoint({ ...point, y })}
              value={point.y}
            />
          </div>
          <dl className="grid gap-2 text-sm">
            <Metric
              label="Cartesian"
              value={<InlineMath latex={polar.cartesianLatex} />}
            />
            <Metric label="Polar" value={<InlineMath latex={polar.polarLatex} />} />
            <Metric
              label="Exponential"
              value={<InlineMath latex={polar.exponentialLatex} />}
            />
            <Metric
              label="Product"
              value={
                <InlineMath
                  latex={`${roundTo(product.x)}${product.y < 0 ? "" : "+"}${roundTo(product.y)}i`}
                />
              }
            />
          </dl>
        </div>
      </div>
    </WidgetFrame>
  );
}

function VectorArrow({
  color,
  point
}: {
  color: string;
  point: { x: number; y: number };
}) {
  return (
    <line
      stroke={color}
      strokeLinecap="round"
      strokeWidth={4}
      x1={ORIGIN}
      x2={ORIGIN + point.x * SCALE}
      y1={ORIGIN}
      y2={ORIGIN - point.y * SCALE}
    />
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-white px-3 py-2">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 overflow-x-auto font-mono">{value}</dd>
    </div>
  );
}
