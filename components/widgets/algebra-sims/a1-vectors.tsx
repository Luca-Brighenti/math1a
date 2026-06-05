"use client";

import * as React from "react";
import { MathText } from "@/components/math";
import { SliderField } from "@/components/widgets/shared";
import {
  DraggablePoint,
  PlaneCanvas,
  PlanePolyline,
  VectorArrow
} from "@/components/widgets/shared/plane-canvas";
import { cn } from "@/lib/utils";

// Bespoke simulators for chapter A1 (Introduction to Vectors). Each sub-lesson
// gets its own concept-specific interactive, all built on the shared plane lab.

const DOMAIN: [number, number] = [-6, 6];

function fmt(n: number) {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

function snap(value: number, min = -6, max = 6) {
  return Math.max(min, Math.min(max, Math.round(value * 2) / 2));
}

/** "+ 3" / "- 3" so a following term never renders as "+ -3". */
function signed(n: number) {
  return n < 0 ? `- ${fmt(-n)}` : `+ ${fmt(n)}`;
}

function Readout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 rounded-xl border-2 border-rim bg-surface-soft p-4 font-mono text-sm shadow-hard-sm">
      {children}
    </div>
  );
}

function SimShell({
  canvas,
  controls,
  hint
}: {
  canvas: React.ReactNode;
  controls: React.ReactNode;
  hint: string;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
        <div className="overflow-hidden rounded-2xl border-2 border-rim shadow-hard-sm">
          {canvas}
        </div>
        <div className="space-y-3">{controls}</div>
      </div>
      <p className="rounded-lg border border-rim/30 bg-white px-3 py-2 text-xs leading-5 text-ink-muted">
        {hint}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A1.1 — Scalar vs vector quantities                                  */
/* ------------------------------------------------------------------ */
export function A1ScalarVectorSim() {
  const [head, setHead] = React.useState({ x: 3, y: 4 });
  const [scalarMode, setScalarMode] = React.useState(false);
  const mag = Math.hypot(head.x, head.y);
  const angle = (Math.atan2(head.y, head.x) * 180) / Math.PI;

  return (
    <SimShell
      hint="Drag the arrow tip. The vector keeps both a length and a direction; switch to scalar view to see what is lost when you keep only the length."
      canvas={
        <PlaneCanvas ariaLabel="Draggable vector with live magnitude and direction" xDomain={DOMAIN} yDomain={DOMAIN}>
          {scalarMode ? (
            <line
              className="stroke-review"
              strokeLinecap="round"
              strokeWidth={6}
              x1={180 - (mag / 6) * 150}
              x2={180 + (mag / 6) * 150}
              y1={170}
              y2={170}
            />
          ) : (
            <VectorArrow headX={head.x} headY={head.y} label="a" />
          )}
          {!scalarMode ? (
            <>
              <PlanePolyline
                className="stroke-rim/40"
                points={[
                  [head.x, 0],
                  [head.x, head.y]
                ]}
                width={1.5}
              />
              <PlanePolyline
                className="stroke-rim/40"
                points={[
                  [0, 0],
                  [head.x, 0]
                ]}
                width={1.5}
              />
            </>
          ) : null}
          <DraggablePoint
            ariaLabel="Vector tip"
            label="tip"
            onChange={(x, y) => setHead({ x: snap(x), y: snap(y) })}
            x={head.x}
            y={head.y}
          />
        </PlaneCanvas>
      }
      controls={
        <>
          <button
            className={cn(
              "btn-tactile w-full rounded-lg border-2 border-rim px-3 py-2 text-sm font-bold",
              scalarMode ? "bg-review text-white" : "bg-surface text-foreground"
            )}
            onClick={() => setScalarMode((value) => !value)}
            type="button"
          >
            {scalarMode ? "Showing: scalar (length only)" : "Showing: vector (arrow)"}
          </button>
          <Readout>
            <MathText as="div" className="leading-6" text={`Components: $\\mathbf{a} = (${fmt(head.x)},\\ ${fmt(head.y)})$`} />
            <MathText as="div" className="leading-6" text={`Magnitude: $\\lVert\\mathbf{a}\\rVert = \\sqrt{(${fmt(head.x)})^2 + (${fmt(head.y)})^2} = ${fmt(mag)}$`} />
            {scalarMode ? (
              <MathText as="div" className="leading-6" text={`Scalar keeps only $${fmt(mag)}$ — the direction $${fmt(angle)}^\\circ$ is gone.`} />
            ) : (
              <MathText as="div" className="leading-6" text={`Direction: $\\theta = ${fmt(angle)}^\\circ$ from the $x$-axis.`} />
            )}
          </Readout>
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A1.2 — Vector arithmetic in R^n (add + scalar multiple)             */
/* ------------------------------------------------------------------ */
export function A1VectorArithmeticSim() {
  const [u, setU] = React.useState({ x: 3, y: 1 });
  const [v, setV] = React.useState({ x: 1, y: 3 });
  const [lambda, setLambda] = React.useState(1.5);
  const [mode, setMode] = React.useState<"add" | "scale">("add");
  const sum = { x: u.x + v.x, y: u.y + v.y };
  const scaled = { x: lambda * u.x, y: lambda * u.y };

  return (
    <SimShell
      hint="Drag u and v. In add mode v is redrawn head-to-tail from u, and the resultant runs corner to corner. In scale mode the slider stretches u by λ."
      canvas={
        <PlaneCanvas ariaLabel="Vector addition and scalar multiplication" xDomain={DOMAIN} yDomain={DOMAIN}>
          <VectorArrow className="stroke-primary text-primary" headX={u.x} headY={u.y} label="u" />
          {mode === "add" ? (
            <>
              <VectorArrow
                className="stroke-accent text-accent"
                headX={sum.x}
                headY={sum.y}
                label="v"
                tailX={u.x}
                tailY={u.y}
              />
              <VectorArrow className="stroke-success text-success" headX={sum.x} headY={sum.y} label="u+v" />
            </>
          ) : (
            <>
              <VectorArrow className="stroke-accent text-accent" headX={v.x} headY={v.y} label="v" />
              <VectorArrow
                className="stroke-review text-review"
                headX={scaled.x}
                headY={scaled.y}
                label="λu"
              />
            </>
          )}
          <DraggablePoint color="fill-primary" label="u" onChange={(x, y) => setU({ x: snap(x), y: snap(y) })} x={u.x} y={u.y} />
          <DraggablePoint color="fill-accent" label="v" onChange={(x, y) => setV({ x: snap(x), y: snap(y) })} x={v.x} y={v.y} />
        </PlaneCanvas>
      }
      controls={
        <>
          <div className="flex gap-2">
            {(["add", "scale"] as const).map((m) => (
              <button
                className={cn(
                  "btn-tactile flex-1 rounded-lg border-2 border-rim px-3 py-2 text-sm font-bold",
                  mode === m ? "bg-primary text-white" : "bg-surface text-foreground"
                )}
                key={m}
                onClick={() => setMode(m)}
                type="button"
              >
                {m === "add" ? "u + v" : "λu"}
              </button>
            ))}
          </div>
          {mode === "scale" ? (
            <SliderField label="λ" max={3} min={-3} onChange={setLambda} step={0.5} value={lambda} />
          ) : null}
          <Readout>
            <MathText as="div" className="leading-6" text={`$\\mathbf{u} = (${fmt(u.x)},\\ ${fmt(u.y)})$`} />
            <MathText as="div" className="leading-6" text={`$\\mathbf{v} = (${fmt(v.x)},\\ ${fmt(v.y)})$`} />
            {mode === "add" ? (
              <MathText as="div" className="leading-6" text={`$\\mathbf{u}+\\mathbf{v} = (${fmt(sum.x)},\\ ${fmt(sum.y)})$`} />
            ) : (
              <MathText as="div" className="leading-6" text={`$${fmt(lambda)}\\,\\mathbf{u} = (${fmt(scaled.x)},\\ ${fmt(scaled.y)})$`} />
            )}
          </Readout>
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A1.3 — Analytic geometry: displacement and distance                 */
/* ------------------------------------------------------------------ */
export function A1DistanceSim() {
  const [p, setP] = React.useState({ x: -2, y: -1 });
  const [q, setQ] = React.useState({ x: 3, y: 3 });
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const dist = Math.hypot(dx, dy);

  return (
    <SimShell
      hint="Drag P and Q. The displacement is Q − P, and the dashed legs Δx and Δy form the right triangle whose hypotenuse is the distance."
      canvas={
        <PlaneCanvas ariaLabel="Distance between two draggable points" xDomain={DOMAIN} yDomain={DOMAIN}>
          <PlanePolyline
            className="stroke-rim/50"
            points={[
              [p.x, p.y],
              [q.x, p.y]
            ]}
            width={1.5}
          />
          <PlanePolyline
            className="stroke-rim/50"
            points={[
              [q.x, p.y],
              [q.x, q.y]
            ]}
            width={1.5}
          />
          <VectorArrow
            className="stroke-success text-success"
            headX={q.x}
            headY={q.y}
            label="PQ"
            tailX={p.x}
            tailY={p.y}
          />
          <DraggablePoint color="fill-primary" label="P" onChange={(x, y) => setP({ x: snap(x), y: snap(y) })} x={p.x} y={p.y} />
          <DraggablePoint color="fill-accent" label="Q" onChange={(x, y) => setQ({ x: snap(x), y: snap(y) })} x={q.x} y={q.y} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <MathText as="div" className="leading-6" text={`$P = (${fmt(p.x)},\\ ${fmt(p.y)})$, $Q = (${fmt(q.x)},\\ ${fmt(q.y)})$`} />
          <MathText as="div" className="leading-6" text={`$\\overrightarrow{PQ} = (${fmt(dx)},\\ ${fmt(dy)})$`} />
          <MathText as="div" className="leading-6" text={`$\\Delta x = ${fmt(dx)}$, $\\ \\Delta y = ${fmt(dy)}$`} />
          <MathText as="div" className="leading-6" text={`$d = \\sqrt{(${fmt(dx)})^2 + (${fmt(dy)})^2} = ${fmt(dist)}$`} />
        </Readout>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* A1.4 — Lines: r = a + t d                                           */
/* ------------------------------------------------------------------ */
export function A1LinesSim() {
  const [a, setA] = React.useState({ x: -1, y: 1 });
  const [dHandle, setDHandle] = React.useState({ x: 2, y: 2 });
  const [t, setT] = React.useState(1);
  const d = { x: dHandle.x - a.x, y: dHandle.y - a.y };
  const point = { x: a.x + t * d.x, y: a.y + t * d.y };
  // Long segment for the line (extend well past the view).
  const linePts: Array<[number, number]> = [
    [a.x - 6 * d.x, a.y - 6 * d.y],
    [a.x + 6 * d.x, a.y + 6 * d.y]
  ];
  // Cartesian general form d2 x - d1 y = d2 a1 - d1 a2.
  const c = d.y * a.x - d.x * a.y;

  return (
    <SimShell
      hint="Drag the base point a and the direction handle (which sets d). The slider t walks the cursor along the line; the parametric and Cartesian forms update live."
      canvas={
        <PlaneCanvas ariaLabel="Parametric line with a moving point" xDomain={DOMAIN} yDomain={DOMAIN}>
          <PlanePolyline className="stroke-primary/60" points={linePts} width={2} />
          <VectorArrow className="stroke-accent text-accent" headX={dHandle.x} headY={dHandle.y} label="d" tailX={a.x} tailY={a.y} />
          <circle className="fill-review stroke-white" cx={0} cy={0} r={0} />
          <DraggablePoint color="fill-primary" label="a" onChange={(x, y) => setA({ x: snap(x), y: snap(y) })} x={a.x} y={a.y} />
          <DraggablePoint color="fill-accent" label="a+d" onChange={(x, y) => setDHandle({ x: snap(x), y: snap(y) })} x={dHandle.x} y={dHandle.y} />
          <PointDot x={point.x} y={point.y} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="t" max={3} min={-3} onChange={setT} step={0.25} value={t} />
          <Readout>
            <MathText as="div" className="leading-6" text={`$\\mathbf{a} = (${fmt(a.x)},\\ ${fmt(a.y)})$, $\\ \\mathbf{d} = (${fmt(d.x)},\\ ${fmt(d.y)})$`} />
            <MathText as="div" className="leading-6" text={`$x = ${fmt(a.x)} ${signed(d.x)}t,\\quad y = ${fmt(a.y)} ${signed(d.y)}t$`} />
            <MathText as="div" className="leading-6" text={`Point at $t=${fmt(t)}$: $(${fmt(point.x)},\\ ${fmt(point.y)})$`} />
            <MathText as="div" className="leading-6" text={`Cartesian: $${fmt(d.y)}x ${signed(-d.x)}y = ${fmt(c)}$`} />
          </Readout>
        </>
      }
    />
  );
}

function PointDot({ x, y }: { x: number; y: number }) {
  return <DraggablePoint color="fill-review" onChange={() => undefined} r={6} x={x} y={y} />;
}

/* ------------------------------------------------------------------ */
/* A1.5 — Linear combinations and span (sweeping a plane)              */
/* ------------------------------------------------------------------ */
export function A1SpanSim() {
  const [u, setU] = React.useState({ x: 2, y: 1 });
  const [v, setV] = React.useState({ x: -1, y: 2 });
  const [s, setS] = React.useState(1);
  const [t, setT] = React.useState(1);
  const combo = { x: s * u.x + t * v.x, y: s * u.y + t * v.y };
  const det = u.x * v.y - u.y * v.x;
  const parallel = Math.abs(det) < 1e-9;

  // Lattice lines spanned by u and v to show the plane filling up.
  const lattice: Array<Array<[number, number]>> = [];
  for (let k = -3; k <= 3; k += 1) {
    lattice.push([
      [k * u.x - 4 * v.x, k * u.y - 4 * v.y],
      [k * u.x + 4 * v.x, k * u.y + 4 * v.y]
    ]);
    lattice.push([
      [k * v.x - 4 * u.x, k * v.y - 4 * u.y],
      [k * v.x + 4 * u.x, k * v.y + 4 * u.y]
    ]);
  }

  return (
    <SimShell
      hint="Drag the basis vectors u and v, then sweep the s and t sliders. Their combinations su + tv fill a whole plane — unless u and v line up, when the span collapses to a line."
      canvas={
        <PlaneCanvas ariaLabel="Span of two vectors swept by two sliders" xDomain={DOMAIN} yDomain={DOMAIN}>
          {!parallel
            ? lattice.map((pts, index) => (
                <PlanePolyline className="stroke-rim/15" key={index} points={pts} width={1} />
              ))
            : null}
          <VectorArrow className="stroke-primary text-primary" headX={u.x} headY={u.y} label="u" />
          <VectorArrow className="stroke-accent text-accent" headX={v.x} headY={v.y} label="v" />
          <VectorArrow className="stroke-success text-success" headX={combo.x} headY={combo.y} label="su+tv" />
          <DraggablePoint color="fill-primary" onChange={(x, y) => setU({ x: snap(x), y: snap(y) })} x={u.x} y={u.y} />
          <DraggablePoint color="fill-accent" onChange={(x, y) => setV({ x: snap(x), y: snap(y) })} x={v.x} y={v.y} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="s" max={2} min={-2} onChange={setS} step={0.25} value={s} />
          <SliderField label="t" max={2} min={-2} onChange={setT} step={0.25} value={t} />
          <Readout>
            <MathText as="div" className="leading-6" text={`$s\\,\\mathbf{u} + t\\,\\mathbf{v} = (${fmt(combo.x)},\\ ${fmt(combo.y)})$`} />
            <MathText as="div" className="leading-6" text={`$\\det[\\mathbf{u}\\ \\mathbf{v}] = ${fmt(det)}$`} />
            <MathText
              as="div"
              className="leading-6"
              text={
                parallel
                  ? "u and v are parallel — the span is only a line."
                  : "u and v are independent — the span is the whole plane."
              }
            />
          </Readout>
        </>
      }
    />
  );
}
