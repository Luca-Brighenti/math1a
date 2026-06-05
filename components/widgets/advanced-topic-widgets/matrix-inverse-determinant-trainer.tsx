"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import {
  determinant2x2,
  inverse2x2,
  roundTo,
  type Matrix2x2
} from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";
import { MatrixAreaSketch } from "./boards";

export function MatrixInverseDeterminantTrainer() {
  const [matrix, setMatrix] = React.useState<Matrix2x2>({ a: 2, b: 1, c: 1, d: 2 });
  const determinant = determinant2x2(matrix);
  const inverse = inverse2x2(matrix);
  const completed = Math.abs(determinant) >= 3;
  const xp = useWidgetXp("matrix-inverse-determinant", 15);

  return (
    <WidgetFrame
      challenge="Create a 2 by 2 matrix with determinant at least 3 in absolute value."
      completed={completed}
      explain={
        <p>
          A square matrix is invertible exactly when its determinant is non-zero. For{" "}
          <InlineMath latex={"2\\times2"} /> matrices,{" "}
          <InlineMath latex={"A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}"} />
          .
        </p>
      }
      onAwardXp={xp.award}
      title="Matrix Inverse and Determinant Trainer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <MatrixAreaSketch matrix={matrix} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          {(["a", "b", "c", "d"] as const).map((entry) => (
            <SliderField
              key={entry}
              label={`Matrix entry ${entry}`}
              max={4}
              min={-4}
              onChange={(value) =>
                setMatrix((previous) => ({ ...previous, [entry]: value }))
              }
              step={1}
              value={matrix[entry]}
            />
          ))}
          <MathBlock latex={`\\det A=${roundTo(determinant)}`} />
          <MathBlock
            latex={
              inverse
                ? `A^{-1}=\\begin{pmatrix}${roundTo(inverse.a)}&${roundTo(inverse.b)}\\\\${roundTo(inverse.c)}&${roundTo(inverse.d)}\\end{pmatrix}`
                : "A^{-1}\\text{ does not exist}"
            }
          />
        </div>
      </div>
    </WidgetFrame>
  );
}
