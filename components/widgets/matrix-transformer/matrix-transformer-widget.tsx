"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import {
  determinant2x2,
  roundTo,
  transformUnitSquare
} from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared";

const SVG_SIZE = 260;
const CENTER = SVG_SIZE / 2;
const UNIT = 52;

export function MatrixTransformerWidget() {
  const [matrix, setMatrix] = React.useState({ a: 1, b: 0.5, c: 0, d: 1 });
  const determinant = determinant2x2(matrix);
  const points = transformUnitSquare(matrix);
  const challengeComplete = Math.abs(determinant + 1) < 0.05;
  const widgetXp = useWidgetXp("matrix-transformer", 16);

  return (
    <WidgetFrame
      challenge="Adjust the matrix until the determinant is -1."
      completed={challengeComplete}
      explain={
        <p>
          The determinant is the signed area scale factor. Positive values preserve
          orientation; negative values flip the unit square.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Matrix Transformer"
      xp={16}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(250px,340px)_1fr]">
        <svg
          aria-label="2 by 2 matrix transformation of the unit square"
          className="aspect-square w-full rounded-md border border-border bg-background"
          role="img"
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
        >
          <Grid />
          <polygon
            fill="rgba(29,111,105,0.2)"
            points={points.map(toSvgPoint).join(" ")}
            stroke="#1d6f69"
            strokeWidth={3}
          />
          <polygon
            fill="transparent"
            points={[
              { x: 0, y: 0 },
              { x: 1, y: 0 },
              { x: 1, y: 1 },
              { x: 0, y: 1 }
            ]
              .map(toSvgPoint)
              .join(" ")}
            stroke="#6b7280"
            strokeDasharray="5 4"
            strokeWidth={2}
          />
        </svg>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <SliderField
              label="a"
              max={2}
              min={-2}
              onChange={(a) => setMatrix({ ...matrix, a })}
              value={matrix.a}
            />
            <SliderField
              label="b"
              max={2}
              min={-2}
              onChange={(b) => setMatrix({ ...matrix, b })}
              value={matrix.b}
            />
            <SliderField
              label="c"
              max={2}
              min={-2}
              onChange={(c) => setMatrix({ ...matrix, c })}
              value={matrix.c}
            />
            <SliderField
              label="d"
              max={2}
              min={-2}
              onChange={(d) => setMatrix({ ...matrix, d })}
              value={matrix.d}
            />
          </div>
          <div className="rounded-md border border-border bg-white p-3 text-sm">
            <InlineMath
              latex={`A=\\begin{pmatrix}${roundTo(matrix.a)}&${roundTo(matrix.b)}\\\\${roundTo(matrix.c)}&${roundTo(matrix.d)}\\end{pmatrix}`}
            />
            <p className="mt-2">
              <span className="font-semibold">det(A):</span> {roundTo(determinant, 3)}
            </p>
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}

function Grid() {
  return (
    <>
      {Array.from({ length: 11 }, (_, index) => {
        const position = index * (SVG_SIZE / 10);
        return (
          <g key={position}>
            <line
              className="stroke-border"
              x1={position}
              x2={position}
              y1={0}
              y2={SVG_SIZE}
            />
            <line
              className="stroke-border"
              x1={0}
              x2={SVG_SIZE}
              y1={position}
              y2={position}
            />
          </g>
        );
      })}
      <line
        className="stroke-foreground"
        x1={0}
        x2={SVG_SIZE}
        y1={CENTER}
        y2={CENTER}
      />
      <line
        className="stroke-foreground"
        x1={CENTER}
        x2={CENTER}
        y1={0}
        y2={SVG_SIZE}
      />
    </>
  );
}

function toSvgPoint(point: { x: number; y: number }) {
  return `${CENTER + point.x * UNIT},${CENTER - point.y * UNIT}`;
}
