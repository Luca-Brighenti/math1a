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

// Bespoke simulators for chapter C2 (Limits).

/** An open (hollow) marker for an excluded point such as a removable hole. */
function OpenDot({ className = "stroke-primary", x, y }: { className?: string; x: number; y: number }) {
  const { toPx, toPy } = usePlane();
  return <circle className={cn("fill-white", className)} cx={toPx(x)} cy={toPy(y)} r={6} strokeWidth={2.5} />;
}

/** A horizontal band y ∈ [L−e, L+e] across the whole view. */
function HBand({ L, e, xDomain }: { L: number; e: number; xDomain: [number, number] }) {
  return (
    <PlanePolygon
      className="fill-accent/15 stroke-none"
      points={[[xDomain[0], L - e], [xDomain[1], L - e], [xDomain[1], L + e], [xDomain[0], L + e]]}
      width={0}
    />
  );
}

/* ================================================================== */
/* C2.1 — Limits at infinity                                          */
/* ================================================================== */
export function C2LimitAtInfinitySim() {
  const [x0, setX0] = React.useState(3);
  const f = (x: number) => (3 * x * x + 1) / (x * x + 2);
  const L = 3;
  const fx = f(x0);

  return (
    <SimShell
      hint="As x runs off to infinity, the +1 and +2 stop mattering next to the x² terms, so f(x) flattens toward the ratio of leading coefficients, 3. Slide x out and watch f(x) close in on the dashed line."
      canvas={
        <PlaneCanvas ariaLabel="A function approaching a horizontal asymptote" gridStep={2} xDomain={[-1, 13]} yDomain={[-1, 5]}>
          <PlanePolyline className="stroke-accent" points={[[-1, L], [13, L]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} samples={300} />
          <DraggablePoint color="fill-review" onChange={() => undefined} r={6} x={x0} y={fx} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="x" max={12} min={1} onChange={setX0} step={0.5} value={x0} />
          <Readout>
            <Stat text={`$f(x) = \\dfrac{3x^2 + 1}{x^2 + 2}$`} />
            <Stat text={`$f(${fmt(x0)}) = ${fmt(fx)}$, distance to 3 $= ${fmt(Math.abs(fx - L))}$`} />
            <Stat text={`$\\lim_{x\\to\\infty} f(x) = 3$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C2.2 — Definition of limit at infinity (ε–M)                       */
/* ================================================================== */
export function C2EpsilonMSim() {
  const [eps, setEps] = React.useState(1);
  const L = 2;
  const f = (x: number) => L + 4 / (x + 1);
  // |f - L| = 4/(x+1) < eps  ⇔  x > 4/eps - 1 = M.
  const M = 4 / eps - 1;
  const xD: [number, number] = [0, 14];

  return (
    <SimShell
      hint="lim f = L means: name any tolerance ε, and beyond some cut-off M the graph never leaves the band L ± ε. Shrink ε and the required M slides further right, but one always exists."
      canvas={
        <PlaneCanvas ariaLabel="The epsilon–M definition of a limit at infinity" gridStep={2} xDomain={xD} yDomain={[0, 7]}>
          <HBand L={L} e={eps} xDomain={xD} />
          {M >= 0 && M <= 14 ? <PlanePolyline className="stroke-review" points={[[M, 0], [M, 7]]} width={2} /> : null}
          <PlanePolyline className="stroke-accent/60" points={[[0, L], [14, L]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} samples={300} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="tolerance ε" max={3} min={0.4} onChange={setEps} step={0.2} value={eps} />
          <Readout>
            <Stat text={`$\\lim_{x\\to\\infty}\\left(2 + \\dfrac{4}{x+1}\\right) = 2$`} />
            <Stat text={`For $\\varepsilon = ${fmt(eps)}$, need $x > M = ${fmt(M)}$`} />
            <Stat text={"Beyond M the curve stays inside the band."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C2.3 — Proving a limit from the ε–δ definition                     */
/* ================================================================== */
export function C2EpsilonDeltaSim() {
  const [eps, setEps] = React.useState(1.5);
  const a = 1;
  const L = 3;
  const f = (x: number) => 2 * x + 1;
  // |f - 3| = 2|x - 1| < eps  ⇔  |x - 1| < eps/2 = delta.
  const delta = eps / 2;
  const xD: [number, number] = [-2, 4];
  const yD: [number, number] = [-1, 7];

  return (
    <SimShell
      hint="To prove lim_{x→1}(2x+1) = 3, take any ε-band around 3 and find a δ-band around 1 that the graph maps inside it. Here 2|x−1| < ε forces δ = ε/2 — shrink ε and δ shrinks with it."
      canvas={
        <PlaneCanvas ariaLabel="The epsilon–delta definition of a limit" xDomain={xD} yDomain={yD}>
          <HBand L={L} e={eps} xDomain={xD} />
          <PlanePolygon className="fill-success/15 stroke-none" points={[[a - delta, yD[0]], [a + delta, yD[0]], [a + delta, yD[1]], [a - delta, yD[1]]]} width={0} />
          <FunctionCurve className="stroke-primary" f={f} />
          <DraggablePoint color="fill-review" onChange={() => undefined} r={6} x={a} y={L} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="tolerance ε" max={3} min={0.5} onChange={setEps} step={0.25} value={eps} />
          <Readout>
            <Stat text={`Target: $\\lim_{x\\to 1}(2x+1) = 3$`} />
            <Stat text={`$|f(x) - 3| < ${fmt(eps)} \\iff |x - 1| < ${fmt(delta)}$`} />
            <Stat text={`So $\\delta = \\varepsilon/2 = ${fmt(delta)}$ works.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C2.4 — Limit laws (sum and product)                                */
/* ================================================================== */
export function C2LimitLawsSim() {
  const [x0, setX0] = React.useState(3.5);
  const [law, setLaw] = React.useState<"sum" | "product">("sum");
  const a = 2;
  const f = (x: number) => 0.5 * x + 1; // → 2 at x=2
  const g = (x: number) => 3 - 0.5 * x; // → 2 at x=2
  const Lf = f(a);
  const Lg = g(a);
  const combo = (x: number) => (law === "sum" ? f(x) + g(x) : f(x) * g(x));
  const Lcombo = law === "sum" ? Lf + Lg : Lf * Lg;

  return (
    <SimShell
      hint="Limits respect arithmetic: the limit of a sum is the sum of the limits, and likewise for products. Slide x toward 2 and watch f, g, and their combination each settle onto their own limit."
      canvas={
        <PlaneCanvas ariaLabel="Limit laws for sums and products" xDomain={[-1, 5]} yDomain={[-1, 7]}>
          <PlanePolyline className="stroke-review/50" points={[[a, -1], [a, 7]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} />
          <FunctionCurve className="stroke-accent" f={g} />
          <FunctionCurve className="stroke-success" f={combo} />
          <DraggablePoint color="fill-rim" onChange={() => undefined} r={5} x={x0} y={combo(x0)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setLaw} options={[{ id: "sum", label: "f + g" }, { id: "product", label: "f · g" }]} value={law} />
          <SliderField label="x → 2" max={4.5} min={-0.5} onChange={setX0} step={0.25} value={x0} />
          <Readout>
            <Stat text={`$\\lim f = ${fmt(Lf)},\\ \\lim g = ${fmt(Lg)}$`} />
            <Stat text={`$\\lim (f ${law === "sum" ? "+" : "\\cdot"} g) = ${fmt(Lcombo)}$`} />
            <Stat text={`At $x = ${fmt(x0)}$: combination $= ${fmt(combo(x0))}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C2.5 — Limits at a point (one-sided, removable vs jump)            */
/* ================================================================== */
export function C2LimitAtPointSim() {
  const [mode, setMode] = React.useState<"removable" | "jump">("removable");
  const [x0, setX0] = React.useState(0);
  const c = 1;
  // removable: (x^2-1)/(x-1) = x+1 with a hole at x=1 (value would be 2).
  // jump: x for x<1, x+2 for x>=1.
  const removable = (x: number) => x + 1;
  const jumpLeft = (x: number) => x;
  const jumpRight = (x: number) => x + 2;
  const leftLimit = mode === "removable" ? 2 : 1;
  const rightLimit = mode === "removable" ? 2 : 3;
  const exists = Math.abs(leftLimit - rightLimit) < 1e-9;
  const approaching = mode === "removable" ? removable(x0) : x0 < c ? jumpLeft(x0) : jumpRight(x0);

  return (
    <SimShell
      hint="The two-sided limit exists only when the left and right approaches agree. A removable hole still has a limit (just no value there); a jump has none, because the two sides head to different heights."
      canvas={
        <PlaneCanvas ariaLabel="One-sided limits at a point" xDomain={[-3, 5]} yDomain={[-3, 5]}>
          <PlanePolyline className="stroke-review/40" points={[[c, -3], [c, 5]]} width={1.5} />
          {mode === "removable" ? (
            <>
              <FunctionCurve className="stroke-primary" f={removable} />
              <OpenDot className="stroke-primary" x={c} y={2} />
            </>
          ) : (
            <>
              <FunctionCurve className="stroke-primary" f={jumpLeft} xMax={c} />
              <FunctionCurve className="stroke-accent" f={jumpRight} xMin={c} />
              <OpenDot className="stroke-primary" x={c} y={1} />
              <DraggablePoint color="fill-accent" onChange={() => undefined} r={5} x={c} y={3} />
            </>
          )}
          <DraggablePoint color="fill-rim" label="x" clamp={(x) => ({ x: Math.max(-3, Math.min(5, x)), y: 0 })} onChange={(x) => setX0(Math.round(x * 4) / 4)} x={x0} y={0} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setMode} options={[{ id: "removable", label: "Removable hole" }, { id: "jump", label: "Jump" }]} value={mode} />
          <Readout>
            <Stat text={`Left limit $= ${fmt(leftLimit)}$, right limit $= ${fmt(rightLimit)}$`} />
            <Stat text={exists ? `$\\lim_{x\\to 1} f(x) = ${fmt(leftLimit)}$ (exists)` : "Left ≠ right, so the limit does not exist."} />
            <Stat text={`At $x = ${fmt(x0)}$, $f \\approx ${fmt(approaching)}$`} />
          </Readout>
        </>
      }
    />
  );
}
