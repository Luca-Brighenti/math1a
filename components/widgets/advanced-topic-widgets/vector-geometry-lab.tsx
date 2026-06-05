"use client";

import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import {
  linePoint,
  planePoint,
  pointPlaneDistance,
  roundTo,
  scalarTripleProduct,
  type Vector3D
} from "@/lib/widgets/calculations";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";
import { VectorBoard } from "./boards";

type VectorGeometryVariant =
  | "line-plane-explorer"
  | "scalar-triple-volume"
  | "point-plane-distance";

export function VectorGeometryLab({
  variant = "line-plane-explorer"
}: {
  variant?: VectorGeometryVariant;
}) {
  if (variant === "scalar-triple-volume") {
    return <ScalarTripleProductLab />;
  }

  if (variant === "point-plane-distance") {
    return <PointPlaneDistanceLab />;
  }

  return <LinePlaneExplorer />;
}

function LinePlaneExplorer() {
  const [t, setT] = React.useState(0.5);
  const [u, setU] = React.useState(0.5);
  const [v, setV] = React.useState(0.5);
  const basePoint = { x: 1, y: -1, z: 0 };
  const lineDirection = { x: 2, y: 1, z: 1 };
  const planeBase = { x: 0, y: 0, z: 1 };
  const firstPlaneDirection = { x: 1, y: 0, z: 1 };
  const secondPlaneDirection = { x: 0, y: 1, z: -1 };
  const pointOnLine = linePoint(basePoint, lineDirection, t);
  const pointOnPlane = planePoint(
    planeBase,
    firstPlaneDirection,
    secondPlaneDirection,
    u,
    v
  );
  const completed = Math.abs(t - 1.5) <= 0.05;
  const xp = useWidgetXp("line-plane-explorer", 15);

  return (
    <WidgetFrame
      challenge="Set the line parameter to 1.5 and compare the resulting point with the plane point."
      completed={completed}
      explain={
        <p>
          A line is <InlineMath latex="p+t d" /> and a plane is{" "}
          <InlineMath latex="p+s u+t v" />. The parameters are the coordinates inside
          the span, so membership questions become solving for those parameters.
        </p>
      }
      onAwardXp={xp.award}
      title="Line and Plane Explorer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <VectorBoard
          points={[
            { label: "line", point: pointOnLine },
            { label: "plane", point: pointOnPlane }
          ]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Line parameter t"
            max={2}
            min={-1}
            onChange={setT}
            value={t}
          />
          <SliderField
            label="Plane parameter s"
            max={2}
            min={-1}
            onChange={setU}
            value={u}
          />
          <SliderField
            label="Plane parameter r"
            max={2}
            min={-1}
            onChange={setV}
            value={v}
          />
          <MathBlock latex={`\\ell(t)=(${formatVector(pointOnLine)})`} />
          <MathBlock latex={`\\Pi(s,r)=(${formatVector(pointOnPlane)})`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

function ScalarTripleProductLab() {
  const [height, setHeight] = React.useState(1.2);
  const first = { x: 2, y: 0, z: 0 };
  const second = { x: 0, y: 1.5, z: 0 };
  const third = { x: 0.4, y: 0.2, z: height };
  const signedVolume = scalarTripleProduct(first, second, third);
  const volume = Math.abs(signedVolume);
  const completed = volume >= 6;
  const xp = useWidgetXp("scalar-triple-volume", 15);

  return (
    <WidgetFrame
      challenge="Raise the third vector until the parallelepiped volume is at least 6."
      completed={completed}
      explain={
        <p>
          The scalar triple product <InlineMath latex={"a\\cdot(b\\times c)"} /> is signed
          volume. Its absolute value is the volume of the parallelepiped spanned by the
          three vectors.
        </p>
      }
      onAwardXp={xp.award}
      title="Scalar Triple Product and Volume"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <VectorBoard
          points={[
            { label: "a", point: first },
            { label: "b", point: second },
            { label: "c", point: third }
          ]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Height component of c"
            max={3}
            min={0}
            onChange={setHeight}
            step={0.1}
            value={height}
          />
          <MathBlock latex={`a\\cdot(b\\times c)=${roundTo(signedVolume)}`} />
          <MathBlock latex={`V=|a\\cdot(b\\times c)|=${roundTo(volume)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

function PointPlaneDistanceLab() {
  const [x, setX] = React.useState(5);
  const point = { x, y: 1, z: 1 };
  const planePointValue = { x: 4, y: 0, z: 0 };
  const normal = { x: 1, y: 2, z: -1 };
  const distance = pointPlaneDistance(point, planePointValue, normal);
  const completed = distance >= 1.8;
  const xp = useWidgetXp("point-plane-distance", 15);

  return (
    <WidgetFrame
      challenge="Move the point until its perpendicular distance from the plane is at least 1.8."
      completed={completed}
      explain={
        <p>
          For plane <InlineMath latex={"n\\cdot(x-a)=0"} />, distance is{" "}
          <InlineMath latex={"\\frac{|n\\cdot(p-a)|}{\\|n\\|}"} />. The numerator is the
          normal component of the displacement from the plane.
        </p>
      }
      onAwardXp={xp.award}
      title="Point-Plane Distance Lab"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <VectorBoard points={[{ label: "P", point }]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Point x-coordinate"
            max={8}
            min={-1}
            onChange={setX}
            value={x}
          />
          <MathBlock latex={"\\Pi:x+2y-z=4"} />
          <MathBlock latex={`d(P,\\Pi)=${roundTo(distance)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

function formatVector(vector: Vector3D) {
  return `${roundTo(vector.x)},${roundTo(vector.y)},${roundTo(vector.z)}`;
}
