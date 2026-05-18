"use client";

import { CheckCircle2 } from "lucide-react";
import * as React from "react";
import { Math } from "@/components/math";
import {
  gaussianSystemInitial,
  gaussianSystemOperations,
  type AugmentedMatrix2
} from "@/lib/widgets/calculations";
import { WidgetFrame, useWidgetXp } from "../shared";

export function LinearSystemSolverWidget() {
  const [matrix, setMatrix] = React.useState<AugmentedMatrix2>(gaussianSystemInitial);
  const [stepIndex, setStepIndex] = React.useState(0);
  const [misses, setMisses] = React.useState(0);
  const operation = gaussianSystemOperations[stepIndex];
  const completed = stepIndex >= gaussianSystemOperations.length;
  const widgetXp = useWidgetXp("linear-system-solver", 20);

  function pickOperation(operationId: string) {
    if (!operation || completed) {
      return;
    }

    if (operationId !== operation.id) {
      setMisses((value) => value + 1);
      return;
    }

    setMatrix(operation.apply(matrix));
    setStepIndex((value) => value + 1);
    setMisses(0);
  }

  function reset() {
    setMatrix(gaussianSystemInitial);
    setStepIndex(0);
    setMisses(0);
  }

  return (
    <WidgetFrame
      challenge="Reduce the augmented matrix to x = 3, y = 2."
      completed={completed}
      explain={
        <p>
          Gaussian elimination uses reversible row operations to preserve the solution
          set while replacing the system by an easier equivalent one.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Linear System Solver"
      xp={20}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(260px,360px)_1fr]">
        <div className="rounded-md border border-border bg-background p-4 text-center">
          <MatrixView matrix={matrix} />
          {completed ? (
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary">
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Reduced row echelon form reached.
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              Next target: make the pivot column cleaner.
            </p>
          )}
        </div>
        <div className="space-y-3">
          <div className="grid gap-2">
            {gaussianSystemOperations.map((candidate) => (
              <button
                className="min-h-11 rounded-md border border-border bg-white px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
                disabled={completed}
                key={candidate.id}
                onClick={() => pickOperation(candidate.id)}
                type="button"
              >
                {candidate.label}
              </button>
            ))}
          </div>
          {misses >= 2 ? (
            <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950">
              Hint: eliminate the x-entry in row 2 before scaling row 2.
            </p>
          ) : null}
          <button
            className="min-h-11 rounded-md border border-border px-3 py-2 text-sm font-medium"
            onClick={reset}
            type="button"
          >
            Reset system
          </button>
        </div>
      </div>
    </WidgetFrame>
  );
}

function MatrixView({ matrix }: { matrix: AugmentedMatrix2 }) {
  const latex = `\\left[\\begin{array}{cc|c}${formatRow(matrix[0])}\\\\${formatRow(matrix[1])}\\end{array}\\right]`;
  return <Math latex={latex} />;
}

function formatRow(row: [number, number, number]) {
  return row.map((value) => (Object.is(value, -0) ? 0 : value)).join("&");
}
