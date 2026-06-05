"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import {
  cross,
  dot,
  norm,
  projection,
  roundTo,
  type Vector3D
} from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared";

const LazyVectorScene = dynamic(
  () => import("./vector-scene").then((module) => module.VectorScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[300px] items-center justify-center rounded-md border border-border bg-slate-950 text-sm text-white">
        Loading 3D vector scene...
      </div>
    )
  }
);

export function VectorPlaygroundWidget() {
  const [a, setA] = React.useState<Vector3D>({ x: 2, y: 1, z: 0 });
  const [b, setB] = React.useState<Vector3D>({ x: 1, y: -1, z: 1 });
  const crossVector = cross(a, b);
  const projectionVector = projection(a, b);
  const dotProduct = dot(a, b);
  const challengeComplete =
    Math.abs(dotProduct) < 0.05 && norm(a) > 0.5 && norm(b) > 0.5;
  const widgetXp = useWidgetXp("vector-playground", 20);

  return (
    <WidgetFrame
      challenge="Use the sliders to make a and b perpendicular, so a dot b is 0."
      completed={challengeComplete}
      explain={
        <p>
          The dot product measures alignment. When <InlineMath latex={"a\\cdot b=0"} />,
          the projection of <InlineMath latex="a" /> onto <InlineMath latex="b" />{" "}
          collapses and the vectors are orthogonal. The blue vector is{" "}
          <InlineMath latex={"a\\times b"} />.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="3D Vector Playground"
      xp={20}
    >
      <div className="grid gap-4 xl:grid-cols-[minmax(320px,1fr)_360px]">
        <div className="min-h-[320px] overflow-hidden rounded-md border border-border">
          <LazyVectorScene
            a={a}
            b={b}
            crossVector={crossVector}
            projectionVector={projectionVector}
          />
        </div>
        <div className="space-y-4">
          <VectorSliders label="a" setVector={setA} vector={a} />
          <VectorSliders label="b" setVector={setB} vector={b} />
          <dl className="grid gap-2 text-sm">
            <Metric label="Dot product" value={roundTo(dotProduct, 3)} />
            <Metric
              label="Cross product"
              value={`(${roundTo(crossVector.x)}, ${roundTo(crossVector.y)}, ${roundTo(crossVector.z)})`}
            />
            <Metric
              label="Projection of a onto b"
              value={`(${roundTo(projectionVector.x)}, ${roundTo(projectionVector.y)}, ${roundTo(projectionVector.z)})`}
            />
            <Metric label="Parallelogram area" value={roundTo(norm(crossVector), 3)} />
          </dl>
        </div>
      </div>
    </WidgetFrame>
  );
}

function VectorSliders({
  label,
  setVector,
  vector
}: {
  label: string;
  setVector: React.Dispatch<React.SetStateAction<Vector3D>>;
  vector: Vector3D;
}) {
  return (
    <div className="rounded-md border border-border bg-background p-3">
      <p className="mb-2 font-mono text-xs uppercase tracking-normal text-muted-foreground">
        Vector {label}
      </p>
      <div className="grid gap-2">
        <SliderField
          label={`${label} x`}
          max={3}
          min={-3}
          onChange={(x) => setVector({ ...vector, x })}
          value={vector.x}
        />
        <SliderField
          label={`${label} y`}
          max={3}
          min={-3}
          onChange={(y) => setVector({ ...vector, y })}
          value={vector.y}
        />
        <SliderField
          label={`${label} z`}
          max={3}
          min={-3}
          onChange={(z) => setVector({ ...vector, z })}
          value={vector.z}
        />
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-white px-3 py-2">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono">{value}</dd>
    </div>
  );
}
