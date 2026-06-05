"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import {
  IsoCanvas,
  IsoFace,
  IsoVector,
  type Vec3
} from "@/components/widgets/shared/iso-canvas";
import {
  DraggablePoint,
  PlaneCanvas,
  PlanePolygon,
  PlanePolyline,
  VectorArrow,
  usePlane
} from "@/components/widgets/shared/plane-canvas";
import { DOMAIN, Readout, SimShell, Stat, fmt, signed, snap } from "./sim-kit";

// Bespoke simulators for chapter A2 (Vector Geometry).

/* ------------------------------------------------------------------ */
/* A2.1 — Lengths: the norm as a Pythagorean hypotenuse                */
/* ------------------------------------------------------------------ */
export function A2LengthSim() {
  const [u, setU] = React.useState({ x: 3, y: 2 });
  const mag = Math.hypot(u.x, u.y);

  return (
    <SimShell
      hint="Drag the vector tip. The horizontal and vertical legs build two squares of area u₁² and u₂²; the vector's length is the hypotenuse √(u₁²+u₂²)."
      canvas={
        <PlaneCanvas ariaLabel="Vector length as a Pythagorean hypotenuse" xDomain={DOMAIN} yDomain={DOMAIN}>
          {/* square on the horizontal leg (area u1^2) */}
          <PlanePolygon
            className="fill-primary/15 stroke-primary/50"
            points={[
              [0, 0],
              [u.x, 0],
              [u.x, -u.x],
              [0, -u.x]
            ]}
          />
          {/* square on the vertical leg (area u2^2) */}
          <PlanePolygon
            className="fill-accent/20 stroke-accent/60"
            points={[
              [u.x, 0],
              [u.x, u.y],
              [u.x + u.y, u.y],
              [u.x + u.y, 0]
            ]}
          />
          <PlanePolyline
            className="stroke-rim/50"
            points={[
              [0, 0],
              [u.x, 0],
              [u.x, u.y]
            ]}
            width={1.5}
          />
          <VectorArrow className="stroke-success text-success" headX={u.x} headY={u.y} label="u" />
          <DraggablePoint
            clamp={(x, y) => ({ x: snap(x, -3, 3), y: snap(y, -3, 3) })}
            label="tip"
            onChange={(x, y) => setU({ x: snap(x, -3, 3), y: snap(y, -3, 3) })}
            x={u.x}
            y={u.y}
          />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$\\mathbf{u} = (${fmt(u.x)},\\ ${fmt(u.y)})$`} />
          <Stat text={`$u_1^2 = ${fmt(u.x * u.x)},\\ \\ u_2^2 = ${fmt(u.y * u.y)}$`} />
          <Stat text={`$\\lVert\\mathbf{u}\\rVert = \\sqrt{${fmt(u.x * u.x + u.y * u.y)}} = ${fmt(mag)}$`} />
        </Readout>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A2.2 — The dot product and the angle between vectors                */
/* ------------------------------------------------------------------ */
export function A2DotProductSim() {
  const [u, setU] = React.useState({ x: 4, y: 1 });
  const [v, setV] = React.useState({ x: 1, y: 3 });
  const dot = u.x * v.x + u.y * v.y;
  const mu = Math.hypot(u.x, u.y);
  const mv = Math.hypot(v.x, v.y);
  const cos = mu > 0 && mv > 0 ? dot / (mu * mv) : 0;
  const angle = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
  const perpendicular = Math.abs(dot) < 0.25;

  return (
    <SimShell
      hint="Drag both vectors. The dot product is positive when they point similarly, negative when opposed, and exactly zero when they are perpendicular."
      canvas={
        <PlaneCanvas ariaLabel="Dot product and angle between two vectors" xDomain={DOMAIN} yDomain={DOMAIN}>
          <VectorArrow className="stroke-primary text-primary" headX={u.x} headY={u.y} label="u" />
          <VectorArrow className="stroke-accent text-accent" headX={v.x} headY={v.y} label="v" />
          <DraggablePoint color="fill-primary" onChange={(x, y) => setU({ x: snap(x), y: snap(y) })} x={u.x} y={u.y} />
          <DraggablePoint color="fill-accent" onChange={(x, y) => setV({ x: snap(x), y: snap(y) })} x={v.x} y={v.y} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$\\mathbf{u}\\cdot\\mathbf{v} = (${fmt(u.x)})(${fmt(v.x)}) + (${fmt(u.y)})(${fmt(v.y)}) = ${fmt(dot)}$`} />
          <Stat text={`$\\lVert\\mathbf{u}\\rVert = ${fmt(mu)},\\ \\ \\lVert\\mathbf{v}\\rVert = ${fmt(mv)}$`} />
          <Stat text={`$\\cos\\theta = ${fmt(cos)},\\ \\ \\theta = ${fmt(angle)}^\\circ$`} />
          <Stat
            text={
              perpendicular
                ? "$\\mathbf{u}\\cdot\\mathbf{v}=0$ — the vectors are perpendicular."
                : dot > 0
                  ? "Positive: the vectors share a direction."
                  : "Negative: the vectors oppose each other."
            }
          />
        </Readout>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A2.3 — Orthogonality and projection (the shadow)                    */
/* ------------------------------------------------------------------ */
export function A2ProjectionSim() {
  const [a, setA] = React.useState({ x: 2, y: 4 });
  const [b, setB] = React.useState({ x: 4, y: 1 });
  const bb = b.x * b.x + b.y * b.y;
  const k = bb > 0 ? (a.x * b.x + a.y * b.y) / bb : 0;
  const proj = { x: k * b.x, y: k * b.y };
  const scalarProj = Math.hypot(b.x, b.y) > 0 ? (a.x * b.x + a.y * b.y) / Math.hypot(b.x, b.y) : 0;

  return (
    <SimShell
      hint="Drag a and the direction b. The shadow of a onto b is the projection; the dashed line from a's tip meets b at a right angle."
      canvas={
        <PlaneCanvas ariaLabel="Projection of one vector onto another" xDomain={DOMAIN} yDomain={DOMAIN}>
          <PlanePolyline
            className="stroke-accent/40"
            points={[
              [-2 * b.x, -2 * b.y],
              [2 * b.x, 2 * b.y]
            ]}
            width={1.5}
          />
          <VectorArrow className="stroke-primary text-primary" headX={a.x} headY={a.y} label="a" />
          <VectorArrow className="stroke-accent text-accent" headX={b.x} headY={b.y} label="b" />
          <PlanePolyline
            className="stroke-review"
            points={[
              [a.x, a.y],
              [proj.x, proj.y]
            ]}
            width={1.5}
          />
          <VectorArrow className="stroke-success text-success" headX={proj.x} headY={proj.y} label="proj" width={3.5} />
          <DraggablePoint color="fill-primary" onChange={(x, y) => setA({ x: snap(x), y: snap(y) })} x={a.x} y={a.y} />
          <DraggablePoint color="fill-accent" onChange={(x, y) => setB({ x: snap(x), y: snap(y) })} x={b.x} y={b.y} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a} = \\dfrac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$`} />
          <Stat text={`$= (${fmt(proj.x)},\\ ${fmt(proj.y)})$`} />
          <Stat text={`Scalar projection $= ${fmt(scalarProj)}$`} />
        </Readout>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A2.4 — The cross product as a signed parallelogram area             */
/* ------------------------------------------------------------------ */
export function A2CrossProductSim() {
  const [u, setU] = React.useState({ x: 3, y: 1 });
  const [v, setV] = React.useState({ x: 1, y: 3 });
  const crossZ = u.x * v.y - u.y * v.x;
  const area = Math.abs(crossZ);
  const cx = (u.x + v.x) / 2;
  const cy = (u.y + v.y) / 2;

  return (
    <SimShell
      hint="Drag u and v. The shaded parallelogram's area equals |u×v|, and the symbol shows whether u×v points out of (⊙) or into (⊗) the page."
      canvas={
        <PlaneCanvas ariaLabel="Cross product magnitude as a parallelogram area" xDomain={DOMAIN} yDomain={DOMAIN}>
          <PlanePolygon
            className="fill-success/20 stroke-success/60"
            points={[
              [0, 0],
              [u.x, u.y],
              [u.x + v.x, u.y + v.y],
              [v.x, v.y]
            ]}
          />
          <VectorArrow className="stroke-primary text-primary" headX={u.x} headY={u.y} label="u" />
          <VectorArrow className="stroke-accent text-accent" headX={v.x} headY={v.y} label="v" />
          <CrossDirectionMark cx={cx} cy={cy} sign={crossZ} />
          <DraggablePoint color="fill-primary" onChange={(x, y) => setU({ x: snap(x), y: snap(y) })} x={u.x} y={u.y} />
          <DraggablePoint color="fill-accent" onChange={(x, y) => setV({ x: snap(x), y: snap(y) })} x={v.x} y={v.y} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$\\mathbf{u}\\times\\mathbf{v}$ (z-part) $= (${fmt(u.x)})(${fmt(v.y)}) - (${fmt(u.y)})(${fmt(v.x)}) = ${fmt(crossZ)}$`} />
          <Stat text={`$\\lVert\\mathbf{u}\\times\\mathbf{v}\\rVert = ${fmt(area)}$ (parallelogram area)`} />
          <Stat
            text={
              Math.abs(crossZ) < 0.25
                ? "Area 0: u and v are parallel."
                : crossZ > 0
                  ? "u×v points out of the page (⊙)."
                  : "u×v points into the page (⊗)."
            }
          />
        </Readout>
      }
    />
  );
}

// Draws the ⊙ / ⊗ out-of-page indicator at the parallelogram centre. Lives as a
// child of PlaneCanvas so it can read the shared transform.
function CrossDirectionMark({ cx, cy, sign }: { cx: number; cy: number; sign: number }) {
  const { toPx, toPy } = usePlane();
  if (Math.abs(sign) < 0.25) {
    return null;
  }
  const x = toPx(cx);
  const y = toPy(cy);
  return (
    <g className="stroke-rim">
      <circle cx={x} cy={y} fill="white" r={9} strokeWidth={1.5} />
      {sign > 0 ? (
        <circle cx={x} cy={y} className="fill-rim" r={2.5} stroke="none" />
      ) : (
        <>
          <line x1={x - 5} x2={x + 5} y1={y - 5} y2={y + 5} strokeWidth={1.5} />
          <line x1={x - 5} x2={x + 5} y1={y + 5} y2={y - 5} strokeWidth={1.5} />
        </>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* A2.5 — Scalar triple product and volume                            */
/* ------------------------------------------------------------------ */
export function A2TripleProductSim() {
  const [ax, setAx] = React.useState(3);
  const [by, setBy] = React.useState(3);
  const [c, setC] = React.useState({ x: 1, y: 0, z: 2 });
  const a: Vec3 = [ax, 0, 0];
  const b: Vec3 = [0, by, 0];
  const cVec: Vec3 = [c.x, c.y, c.z];
  const det = ax * by * c.z; // det[a; b; c] for axis-aligned a, b
  const volume = Math.abs(det);
  const baseArea = Math.abs(ax * by);

  const add = (p: Vec3, q: Vec3): Vec3 => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];
  const O: Vec3 = [0, 0, 0];
  const ab = add(a, b);
  const faces: Array<[Vec3, Vec3, Vec3, Vec3]> = [
    [O, a, ab, b],
    [add(O, cVec), add(a, cVec), add(ab, cVec), add(b, cVec)],
    [O, a, add(a, cVec), add(O, cVec)],
    [b, ab, add(ab, cVec), add(b, cVec)],
    [O, b, add(b, cVec), add(O, cVec)],
    [a, ab, add(ab, cVec), add(a, cVec)]
  ];

  return (
    <SimShell
      hint="The box on a, b, c has volume |a·(b×c)|. Raise c's height (z) to grow the volume; sliding c sideways in x shears the box but never changes the volume. Flatten c to z=0 and the box collapses — the vectors are coplanar."
      canvas={
        <IsoCanvas ariaLabel="Parallelepiped volume from three vectors" axisLength={3.5} scale={22}>
          {faces.map((corners, index) => (
            <IsoFace
              className={index === 0 ? "fill-primary/25 stroke-primary/70" : "fill-accent/15 stroke-accent/50"}
              corners={corners}
              key={index}
            />
          ))}
          <IsoVector className="stroke-primary text-primary" label="a" tip={a} />
          <IsoVector className="stroke-accent text-accent" label="b" tip={b} />
          <IsoVector className="stroke-success text-success" label="c" tip={cVec} />
        </IsoCanvas>
      }
      controls={
        <>
          <SliderField label="a length (x)" max={4} min={1} onChange={setAx} step={0.5} value={ax} />
          <SliderField label="b length (y)" max={4} min={1} onChange={setBy} step={0.5} value={by} />
          <SliderField label="c · x (shear)" max={3} min={-3} onChange={(x) => setC((p) => ({ ...p, x }))} step={0.5} value={c.x} />
          <SliderField label="c · z (height)" max={4} min={-1} onChange={(z) => setC((p) => ({ ...p, z }))} step={0.5} value={c.z} />
          <Readout>
            <Stat text={`Base area $\\lVert\\mathbf{a}\\times\\mathbf{b}\\rVert = ${fmt(baseArea)}$`} />
            <Stat text={`Volume $= |\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})| = ${fmt(volume)}$`} />
            <Stat text={volume < 0.25 ? "Volume 0 — a, b, c are coplanar." : `Height $= ${fmt(Math.abs(c.z))}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A2.6 — Planes in R^3 (point-normal form)                            */
/* ------------------------------------------------------------------ */
export function A2PlaneSim() {
  const [n, setN] = React.useState({ x: 1, y: 1, z: 2 });
  const [d, setD] = React.useState(2);
  const nLen2 = n.x * n.x + n.y * n.y + n.z * n.z;
  const nLen = Math.sqrt(nLen2);
  const center: Vec3 = nLen2 > 0 ? [(d * n.x) / nLen2, (d * n.y) / nLen2, (d * n.z) / nLen2] : [0, 0, 0];

  // Orthonormal basis spanning the plane.
  const nv: Vec3 = [n.x, n.y, n.z];
  const helper: Vec3 = Math.abs(n.x) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const e1 = normalize(cross(nv, helper));
  const e2 = normalize(cross(nv, e1));
  const S = 2.6;
  const corner = (sx: number, sy: number): Vec3 => [
    center[0] + sx * S * e1[0] + sy * S * e2[0],
    center[1] + sx * S * e1[1] + sy * S * e2[1],
    center[2] + sx * S * e1[2] + sy * S * e2[2]
  ];
  const nHat: Vec3 = nLen > 0 ? [center[0] + nv[0] / nLen, center[1] + nv[1] / nLen, center[2] + nv[2] / nLen] : center;

  return (
    <SimShell
      hint="A plane is fixed by one perpendicular normal vector n and an offset d. Tilt n and the whole plane reorients to stay at a right angle to it; the equation n·x = d updates live."
      canvas={
        <IsoCanvas ariaLabel="Plane in space defined by its normal vector">
          <IsoFace
            className="fill-primary/20 stroke-primary/70"
            corners={[corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)]}
          />
          <IsoVector className="stroke-review text-review" label="n" tail={center} tip={nHat} />
        </IsoCanvas>
      }
      controls={
        <>
          <SliderField label="n · x" max={3} min={-3} onChange={(x) => setN((p) => ({ ...p, x }))} step={0.5} value={n.x} />
          <SliderField label="n · y" max={3} min={-3} onChange={(y) => setN((p) => ({ ...p, y }))} step={0.5} value={n.y} />
          <SliderField label="n · z" max={3} min={-3} onChange={(z) => setN((p) => ({ ...p, z }))} step={0.5} value={n.z} />
          <SliderField label="offset d" max={4} min={-4} onChange={setD} step={0.5} value={d} />
          <Readout>
            <Stat text={`$${fmt(n.x)}x ${signed(n.y)}y ${signed(n.z)}z = ${fmt(d)}$`} />
            <Stat text={`$\\mathbf{n} = (${fmt(n.x)},\\ ${fmt(n.y)},\\ ${fmt(n.z)})$`} />
            <Stat text={`Distance to origin $= ${fmt(nLen > 0 ? Math.abs(d) / nLen : 0)}$`} />
          </Readout>
        </>
      }
    />
  );
}

function cross(p: Vec3, q: Vec3): Vec3 {
  return [
    p[1] * q[2] - p[2] * q[1],
    p[2] * q[0] - p[0] * q[2],
    p[0] * q[1] - p[1] * q[0]
  ];
}

function normalize(p: Vec3): Vec3 {
  const len = Math.hypot(p[0], p[1], p[2]);
  return len > 0 ? [p[0] / len, p[1] / len, p[2] / len] : [0, 0, 0];
}
