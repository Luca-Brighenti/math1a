"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import {
  DraggablePoint,
  FunctionCurve,
  PlaneCanvas,
  PlanePolygon,
  PlanePolyline,
  usePlane
} from "@/components/widgets/shared/plane-canvas";
import { Readout, SimShell, Stat, ToggleRow, fmt } from "@/components/widgets/algebra-sims/sim-kit";
import { cn } from "@/lib/utils";

// Bespoke simulators for chapter C3 (Properties of Continuous Functions).

function OpenDot({ className = "stroke-primary", x, y }: { className?: string; x: number; y: number }) {
  const { toPx, toPy } = usePlane();
  return <circle className={cn("fill-white", className)} cx={toPx(x)} cy={toPy(y)} r={6} strokeWidth={2.5} />;
}

/* ================================================================== */
/* C3.1 — Combining continuous functions                              */
/* ================================================================== */
const C31_F = (x: number) => 0.6 * x + 0.5;
const C31_G = (x: number) => 1.5 * Math.sin(x);

export function C3CombiningSim() {
  const [law, setLaw] = React.useState<"sum" | "product" | "compose">("sum");
  const combo = (x: number) =>
    law === "sum" ? C31_F(x) + C31_G(x) : law === "product" ? C31_F(x) * C31_G(x) : C31_F(C31_G(x));
  const formula =
    law === "sum"
      ? "f(x) + g(x)"
      : law === "product"
        ? "f(x)\\,g(x)"
        : "f(g(x))";

  return (
    <SimShell
      hint="Adding, multiplying, or composing continuous functions always gives another continuous function — no new breaks can appear. The faint curves are f and g; the bold one is the combination you pick."
      canvas={
        <PlaneCanvas ariaLabel="Combining two continuous functions" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <FunctionCurve className="stroke-rim/40" f={C31_F} width={1.5} />
          <FunctionCurve className="stroke-rim/40" f={C31_G} width={1.5} />
          <FunctionCurve className="stroke-primary" f={combo} samples={320} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setLaw}
            options={[{ id: "sum", label: "f + g" }, { id: "product", label: "f · g" }, { id: "compose", label: "f ∘ g" }]}
            value={law}
          />
          <Readout>
            <Stat text={"$f(x) = 0.6x + 0.5,\\quad g(x) = 1.5\\sin x$"} />
            <Stat text={`Combination: $${formula}$`} />
            <Stat text={"Both are continuous everywhere, so the result is too."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C3.2 — Continuity on an interval                                   */
/* ================================================================== */
export function C3IntervalContinuitySim() {
  const [a, setA] = React.useState(-2);
  const [b, setB] = React.useState(3);
  const jumpAt = 1;
  const left = (x: number) => x;
  const right = (x: number) => x + 2;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const yD: [number, number] = [-4, 6];
  const breaksInside = lo < jumpAt && jumpAt < hi;

  return (
    <SimShell
      hint="A function is continuous on [a, b] when it has no break anywhere in it. This graph jumps at x = 1: drag the interval so the jump is inside, and continuity on [a, b] fails."
      canvas={
        <PlaneCanvas ariaLabel="Continuity of a function on an interval" xDomain={[-4, 5]} yDomain={yD}>
          <PlanePolygon className="fill-accent/15 stroke-none" points={[[lo, yD[0]], [hi, yD[0]], [hi, yD[1]], [lo, yD[1]]]} width={0} />
          <FunctionCurve className="stroke-primary" f={left} xMax={jumpAt} />
          <FunctionCurve className="stroke-primary" f={right} xMin={jumpAt} />
          <OpenDot x={jumpAt} y={left(jumpAt)} />
          <DraggablePoint color="fill-success" onChange={() => undefined} r={5} x={jumpAt} y={right(jumpAt)} />
          <DraggablePoint color="fill-review" label="a" clamp={(x) => ({ x: Math.round(x * 2) / 2, y: 0 })} onChange={(x) => setA(Math.round(x * 2) / 2)} x={a} y={0} />
          <DraggablePoint color="fill-review" label="b" clamp={(x) => ({ x: Math.round(x * 2) / 2, y: 0 })} onChange={(x) => setB(Math.round(x * 2) / 2)} x={b} y={0} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`Interval $[${fmt(lo)},\\ ${fmt(hi)}]$, jump at $x = 1$`} />
          <Stat
            text={
              breaksInside
                ? "The jump lies inside — f is NOT continuous on [a, b]."
                : "No break inside — f is continuous on [a, b]."
            }
          />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C3.3 — The Intermediate Value Theorem                              */
/* ================================================================== */
function solveCrossing(f: (x: number) => number, lo: number, hi: number, N: number) {
  const g = (x: number) => f(x) - N;
  let prev = lo;
  let prevV = g(lo);
  const steps = 400;
  for (let i = 1; i <= steps; i += 1) {
    const x = lo + ((hi - lo) * i) / steps;
    const v = g(x);
    if (prevV === 0) return prev;
    if (prevV * v < 0) {
      let aa = prev;
      let bb = x;
      for (let k = 0; k < 40; k += 1) {
        const m = (aa + bb) / 2;
        if (g(aa) * g(m) <= 0) bb = m;
        else aa = m;
      }
      return (aa + bb) / 2;
    }
    prev = x;
    prevV = v;
  }
  return null;
}

export function C3IvtSim() {
  const f = (x: number) => 0.15 * x * x * x + 0.3 * x;
  const a = -3;
  const b = 3;
  const fa = f(a);
  const fb = f(b);
  const [N, setN] = React.useState(1);
  const c = solveCrossing(f, a, b, N);

  return (
    <SimShell
      hint="If f is continuous on [a, b], it can't skip any value between f(a) and f(b). Pick a target height N in that range and the IVT promises at least one point c where f(c) = N — here is that crossing."
      canvas={
        <PlaneCanvas ariaLabel="The Intermediate Value Theorem" xDomain={[-3.6, 3.6]} yDomain={[-5.5, 5.5]}>
          <PlanePolyline className="stroke-accent" points={[[-3.6, N], [3.6, N]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} samples={300} />
          <DraggablePoint color="fill-rim" label="a" onChange={() => undefined} r={5} x={a} y={fa} />
          <DraggablePoint color="fill-rim" label="b" onChange={() => undefined} r={5} x={b} y={fb} />
          {c !== null ? <DraggablePoint color="fill-success" label="c" onChange={() => undefined} r={6} x={c} y={N} /> : null}
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="target N" max={4.9} min={-4.9} onChange={setN} step={0.3} value={N} />
          <Readout>
            <Stat text={`$f(a) = ${fmt(fa)},\\ f(b) = ${fmt(fb)}$`} />
            <Stat text={`Target $N = ${fmt(N)}$`} />
            <Stat text={c !== null ? `Guaranteed $c = ${fmt(c)}$ with $f(c) = N$` : "N is outside [f(a), f(b)]."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C3.4 — The max–min (Extreme Value) theorem                         */
/* ================================================================== */
function extremesOf(f: (x: number) => number, lo: number, hi: number) {
  let maxX = lo;
  let maxV = f(lo);
  let minX = lo;
  let minV = f(lo);
  const steps = 400;
  for (let i = 0; i <= steps; i += 1) {
    const x = lo + ((hi - lo) * i) / steps;
    const v = f(x);
    if (v > maxV) {
      maxV = v;
      maxX = x;
    }
    if (v < minV) {
      minV = v;
      minX = x;
    }
  }
  return { maxX, maxV, minX, minV };
}

export function C3ExtremeValueSim() {
  const f = (x: number) => 2 * Math.sin(x) + 0.25 * x;
  const [a, setA] = React.useState(-4);
  const [b, setB] = React.useState(4);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const ext = extremesOf(f, lo, hi);

  return (
    <SimShell
      hint="A continuous function on a closed interval [a, b] always reaches a highest and a lowest value somewhere inside it. Drag the endpoints: the max and min markers jump to wherever those extremes now sit."
      canvas={
        <PlaneCanvas ariaLabel="The extreme value theorem" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <PlanePolygon className="fill-accent/15 stroke-none" points={[[lo, -5], [hi, -5], [hi, 5], [lo, 5]]} width={0} />
          <FunctionCurve className="stroke-rim/40" f={f} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} xMax={hi} xMin={lo} />
          <DraggablePoint color="fill-success" label="max" onChange={() => undefined} r={6} x={ext.maxX} y={ext.maxV} />
          <DraggablePoint color="fill-review" label="min" onChange={() => undefined} r={6} x={ext.minX} y={ext.minV} />
          <DraggablePoint color="fill-rim" label="a" clamp={(x) => ({ x: Math.round(x * 2) / 2, y: 0 })} onChange={(x) => setA(Math.round(x * 2) / 2)} x={a} y={0} />
          <DraggablePoint color="fill-rim" label="b" clamp={(x) => ({ x: Math.round(x * 2) / 2, y: 0 })} onChange={(x) => setB(Math.round(x * 2) / 2)} x={b} y={0} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`On $[${fmt(lo)},\\ ${fmt(hi)}]$:`} />
          <Stat text={`Maximum $f(${fmt(ext.maxX)}) = ${fmt(ext.maxV)}$`} />
          <Stat text={`Minimum $f(${fmt(ext.minX)}) = ${fmt(ext.minV)}$`} />
        </Readout>
      }
    />
  );
}
