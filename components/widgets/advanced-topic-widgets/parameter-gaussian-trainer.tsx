"use client";

import { CheckCircle2 } from "lucide-react";
import * as React from "react";
import { MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { classifyLinearSystemParameter, roundTo } from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

export function ParameterGaussianTrainer() {
  const [parameter, setParameter] = React.useState(0);
  const [stepIndex, setStepIndex] = React.useState(0);
  const status = classifyLinearSystemParameter(parameter);
  const determinant = 1 - parameter;
  const completed = Math.abs(parameter - 1) <= 0.05 && stepIndex >= 3;
  const xp = useWidgetXp("parameter-gaussian-trainer", 15);
  const steps = [
    "Write the augmented matrix.",
    "Use R2 <- R2 - k R1.",
    "Inspect the second row.",
    "Classify unique versus infinitely many solutions."
  ];

  return (
    <WidgetFrame
      challenge="Find the parameter value that creates infinitely many solutions, then complete the row-reduction checks."
      completed={completed}
      explain={
        <p>
          Parameter systems are solved by row reduction plus case splitting. Pivots give
          uniqueness; a zero row with a matching right side gives infinitely many
          solutions; a zero row with a non-zero right side gives inconsistency.
        </p>
      }
      onAwardXp={xp.award}
      title="Parameter System and Gaussian Elimination Trainer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-md border border-border bg-white p-4">
          <MathBlock latex={"\\begin{cases}x+y=2\\\\kx+y=k+1\\end{cases}"} />
          <MathBlock
            latex={`\\det\\begin{pmatrix}1&1\\\\${roundTo(parameter)}&1\\end{pmatrix}=${roundTo(determinant)}`}
          />
          <p className="mt-3 text-sm">
            Classification: <strong>{status}</strong>
          </p>
          <ol className="mt-3 grid gap-2 text-sm">
            {steps.map((step, index) => (
              <li
                className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2"
                key={step}
              >
                {index < stepIndex ? (
                  <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                ) : (
                  <span className="size-4 rounded-full border border-border" />
                )}
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Parameter k"
            max={2}
            min={-2}
            onChange={setParameter}
            value={parameter}
          />
          <Button
            disabled={stepIndex >= steps.length}
            onClick={() => setStepIndex((value) => Math.min(steps.length, value + 1))}
            type="button"
          >
            Apply next row-reduction check
          </Button>
        </div>
      </div>
    </WidgetFrame>
  );
}
