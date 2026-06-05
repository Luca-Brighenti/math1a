"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { complexRoots, roundTo } from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";
import { ArgandBoard } from "./boards";

export function ComplexRootsLociLab() {
  const [radius, setRadius] = React.useState(8);
  const [argument, setArgument] = React.useState(Math.PI / 2);
  const [degree, setDegree] = React.useState(3);
  const roots = complexRoots(radius, argument, degree);
  const completed = degree >= 4 && radius >= 8;
  const xp = useWidgetXp("complex-roots-loci", 15);

  return (
    <WidgetFrame
      challenge="Show at least four roots and use a modulus of 8 or more."
      completed={completed}
      explain={
        <p>
          Solving <InlineMath latex={"z^n=re^{i\\theta}"} /> gives roots with modulus{" "}
          <InlineMath latex="r^{1/n}" /> and arguments{" "}
          <InlineMath latex={"(\\theta+2k\\pi)/n"} />. Equal argument gaps create the
          regular polygon in the Argand plane.
        </p>
      }
      onAwardXp={xp.award}
      title="Complex Roots and Loci Lab"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ArgandBoard points={roots} radius={2.5} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Modulus r"
            max={16}
            min={1}
            onChange={setRadius}
            step={1}
            value={radius}
          />
          <SliderField
            label="Argument theta"
            max={Math.PI * 2}
            min={0}
            onChange={setArgument}
            value={argument}
          />
          <SliderField
            label="Root degree n"
            max={6}
            min={2}
            onChange={(value) => setDegree(Math.round(value))}
            step={1}
            value={degree}
          />
          <MathBlock
            latex={`z^${degree}=${roundTo(radius)}e^{${roundTo(argument)}i}`}
          />
        </div>
      </div>
    </WidgetFrame>
  );
}
