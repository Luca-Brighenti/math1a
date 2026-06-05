"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import {
  DraggablePoint,
  FunctionCurve,
  PlaneCanvas,
  PlanePolygon,
  PlanePolyline
} from "@/components/widgets/shared/plane-canvas";
import { Readout, SimShell, Stat, ToggleRow, fmt } from "@/components/widgets/algebra-sims/sim-kit";
import { dfdx, d2fdx2, derivRange, findRoot, findRoots, lineFrom, tangentPts, type Fn } from "./calc-utils";

// Bespoke simulators for chapter C5 (Mean Value Theorem and Applications).

/* ================================================================== */
/* C5.1 — The Mean Value Theorem                                      */
/* ================================================================== */
export function C5MvtSim() {
  const f: Fn = (x) => 0.1 * x * x * x - 0.5 * x + 2;
  const [a, setA] = React.useState(-3);
  const [b, setB] = React.useState(3);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const degenerate = hi - lo < 0.5;
  const slope = degenerate ? 0 : (f(hi) - f(lo)) / (hi - lo);
  const c = degenerate ? null : findRoot((x) => dfdx(f, x) - slope, lo + 1e-3, hi - 1e-3);

  return (
    <SimShell
      hint="On [a, b] the average rate of change is the slope of the secant. The MVT guarantees at least one interior point c where the tangent is exactly parallel to that secant — drag the endpoints and watch c track it."
      canvas={
        <PlaneCanvas ariaLabel="The Mean Value Theorem" xDomain={[-5, 5]} yDomain={[-2, 6]}>
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-accent" points={[[lo, f(lo)], [hi, f(hi)]]} width={2} />
          {c !== null ? <PlanePolyline className="stroke-success" points={tangentPts(f, c, c - 2.5, c + 2.5)} width={2} /> : null}
          {c !== null ? <DraggablePoint color="fill-success" label="c" onChange={() => undefined} r={6} x={c} y={f(c)} /> : null}
          <DraggablePoint color="fill-review" label="a" clamp={(x) => ({ x: Math.round(x * 2) / 2, y: 0 })} onChange={(x) => setA(Math.round(x * 2) / 2)} x={a} y={0} />
          <DraggablePoint color="fill-review" label="b" clamp={(x) => ({ x: Math.round(x * 2) / 2, y: 0 })} onChange={(x) => setB(Math.round(x * 2) / 2)} x={b} y={0} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`Secant slope $= \\dfrac{f(b)-f(a)}{b-a} = ${fmt(slope)}$`} />
          <Stat text={c !== null ? `Parallel tangent at $c = ${fmt(c)}$` : "No interior c in this range."} />
          <Stat text={c !== null ? `$f'(${fmt(c)}) = ${fmt(slope)}$` : ""} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C5.2 — Proof of the MVT (tilt to Rolle)                            */
/* ================================================================== */
export function C5MvtProofSim() {
  const f: Fn = (x) => 0.1 * x * x * x - 0.5 * x + 2;
  const a = -2;
  const b = 3;
  const slope = (f(b) - f(a)) / (b - a);
  const secant = (x: number) => f(a) + slope * (x - a);
  const g: Fn = (x) => f(x) - secant(x);
  const [view, setView] = React.useState<"f" | "g">("f");
  const c = findRoot((x) => dfdx(g, x), a + 1e-3, b - 1e-3);

  return (
    <SimShell
      hint="Subtract the secant line from f. The new function g has g(a) = g(b) = 0, so Rolle's theorem gives a flat point g′(c) = 0 — and since g′ = f′ − slope, that means f′(c) equals the secant slope. That is the MVT."
      canvas={
        <PlaneCanvas ariaLabel="Proving the MVT by reducing to Rolle's theorem" xDomain={[-4, 4]} yDomain={[-3, 5]}>
          {view === "f" ? (
            <>
              <FunctionCurve className="stroke-primary" f={f} />
              <PlanePolyline className="stroke-accent" points={[[a, f(a)], [b, f(b)]]} width={2} />
            </>
          ) : (
            <>
              <FunctionCurve className="stroke-primary" f={g} />
              <PlanePolyline className="stroke-accent" points={[[-4, 0], [4, 0]]} width={1.5} />
              {c !== null ? <PlanePolyline className="stroke-success" points={lineFrom(c, g(c), 0, c - 2, c + 2)} width={2} /> : null}
              {c !== null ? <DraggablePoint color="fill-success" label="c" onChange={() => undefined} r={6} x={c} y={g(c)} /> : null}
            </>
          )}
          <DraggablePoint color="fill-review" onChange={() => undefined} r={5} x={a} y={view === "f" ? f(a) : 0} />
          <DraggablePoint color="fill-review" onChange={() => undefined} r={5} x={b} y={view === "f" ? f(b) : 0} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setView} options={[{ id: "f", label: "f with secant" }, { id: "g", label: "g = f − secant" }]} value={view} />
          <Readout>
            <Stat text={view === "f" ? "The secant joins (a, f(a)) and (b, f(b))." : "$g(a) = g(b) = 0$ — Rolle applies."} />
            <Stat text={c !== null ? `Flat point at $c = ${fmt(c)}$, so $f'(c) = ${fmt(slope)}$` : ""} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C5.3 — Inequalities from the MVT (bounding f(b))                   */
/* ================================================================== */
export function C5InequalitySim() {
  const f: Fn = (x) => Math.sin(x) + 0.3 * x;
  const a = 0;
  const [b, setB] = React.useState(3);
  const { mn, mx } = derivRange(f, Math.min(a, b), Math.max(a, b));

  return (
    <SimShell
      hint="If the slope f′ stays between m and M on [a, b], the MVT traps the total change: m(b−a) ≤ f(b)−f(a) ≤ M(b−a). The two guide lines from (a, f(a)) are those bounds, and f(b) always lands between them."
      canvas={
        <PlaneCanvas ariaLabel="Bounding a function's change with the MVT" xDomain={[-1, 6]} yDomain={[-2, 6]}>
          <PlanePolyline className="stroke-success/70" points={lineFrom(a, f(a), mn, -1, 6)} width={1.5} />
          <PlanePolyline className="stroke-review/70" points={lineFrom(a, f(a), mx, -1, 6)} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} />
          <DraggablePoint color="fill-accent" label="b" clamp={(x) => ({ x: Math.max(0.5, Math.min(5.5, Math.round(x * 2) / 2)), y: 0 })} onChange={(x) => setB(Math.max(0.5, Math.min(5.5, Math.round(x * 2) / 2)))} x={b} y={0} />
          <DraggablePoint color="fill-primary" onChange={() => undefined} r={5} x={b} y={f(b)} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`On $[0, ${fmt(b)}]$: $m = ${fmt(mn)},\\ M = ${fmt(mx)}$`} />
          <Stat text={`$${fmt(mn * b)} \\le f(b) - f(0) \\le ${fmt(mx * b)}$`} />
          <Stat text={`Actual $f(b) - f(0) = ${fmt(f(b) - f(a))}$`} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C5.4 — Error bounds for the linear approximation                   */
/* ================================================================== */
export function C5ErrorBoundSim() {
  const f: Fn = (x) => Math.sin(x);
  const a = 0;
  const [x, setX] = React.useState(2);
  const L = (t: number) => f(a) + dfdx(f, a) * (t - a);
  const M = 1; // max |f''| = max|sin| = 1
  const bound = (M / 2) * (x - a) * (x - a);
  const actual = Math.abs(f(x) - L(x));

  return (
    <SimShell
      hint="The tangent-line error is controlled by the curvature: |f(x) − L(x)| ≤ ½·M·(x − a)², where M bounds |f″|. The shaded envelope is that guarantee, and the true curve never leaves it."
      canvas={
        <PlaneCanvas ariaLabel="Error bound envelope for a linear approximation" xDomain={[-3.2, 3.2]} yDomain={[-3, 3]}>
          <FunctionCurve className="stroke-accent/60" f={(t) => L(t) + (M / 2) * (t - a) * (t - a)} />
          <FunctionCurve className="stroke-accent/60" f={(t) => L(t) - (M / 2) * (t - a) * (t - a)} />
          <PlanePolyline className="stroke-rim/50" points={tangentPts(f, a, -3.2, 3.2)} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-review" points={[[x, f(x)], [x, L(x)]]} width={2.5} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="approximate at x" max={3} min={-3} onChange={setX} step={0.25} value={x} />
          <Readout>
            <Stat text={`Actual error $= ${fmt(actual)}$`} />
            <Stat text={`Bound $\\tfrac12 M (x-a)^2 = ${fmt(bound)}$`} />
            <Stat text={actual <= bound + 1e-6 ? "Error is within the guaranteed bound." : ""} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C5.5 — The sign of the derivative                                  */
/* ================================================================== */
export function C5SignSim() {
  const f: Fn = (x) => 0.1 * x * x * x - 0.7 * x;
  const fp: Fn = (x) => dfdx(f, x);
  const roots = findRoots(fp, -4, 4);
  const yD: [number, number] = [-4, 4];
  // Build sign segments along the x-axis.
  const cuts = [-4, ...roots, 4];
  const segs = cuts.slice(0, -1).map((x1, i) => {
    const x2 = cuts[i + 1]!;
    const mid = (x1 + x2) / 2;
    return { x1, x2, positive: fp(mid) > 0 };
  });

  return (
    <SimShell
      hint="Where f′ is positive the graph climbs; where f′ is negative it falls. The coloured strip under the axis reads the sign of f′ — green for increasing, red for decreasing — flipping exactly at the turning points."
      canvas={
        <PlaneCanvas ariaLabel="Increasing and decreasing from the sign of the derivative" xDomain={[-4, 4]} yDomain={yD}>
          {segs.map((s, i) => (
            <PlanePolygon className={s.positive ? "fill-success/25 stroke-none" : "fill-review/25 stroke-none"} key={i} points={[[s.x1, -4], [s.x2, -4], [s.x2, -3.4], [s.x1, -3.4]]} width={0} />
          ))}
          <FunctionCurve className="stroke-primary" f={f} />
          <FunctionCurve className="stroke-accent" f={fp} width={2} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={"Bold = f, accent = f′."} />
          <Stat text={`Turning points at $x = ${roots.map((r) => fmt(r)).join(",\\ ")}$`} />
          <Stat text={"Green: f increasing. Red: f decreasing."} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C5.6 — The second derivative and concavity                        */
/* ================================================================== */
export function C5ConcavitySim() {
  const f: Fn = (x) => 0.1 * x * x * x - 0.5 * x;
  const inflection = findRoot((x) => d2fdx2(f, x), -4, 4) ?? 0;

  return (
    <SimShell
      hint="The second derivative measures bending. Where f″ > 0 the curve is concave up (holds water); where f″ < 0 it is concave down. The point where it switches is an inflection point."
      canvas={
        <PlaneCanvas ariaLabel="Concavity from the second derivative" xDomain={[-4, 4]} yDomain={[-4, 4]}>
          <FunctionCurve className="stroke-review" f={f} xMax={inflection} />
          <FunctionCurve className="stroke-primary" f={f} xMin={inflection} />
          <DraggablePoint color="fill-accent" label="inflection" onChange={() => undefined} r={6} x={inflection} y={f(inflection)} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`Inflection at $x = ${fmt(inflection)}$`} />
          <Stat text={"Red arc: concave down ($f'' < 0$)."} />
          <Stat text={"Blue arc: concave up ($f'' > 0$)."} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C5.7 — Critical points and the second-derivative test             */
/* ================================================================== */
export function C5CriticalSim() {
  const [c, setC] = React.useState(0);
  const f: Fn = (x) => 0.05 * x * x * x * x - 0.5 * x * x + c * x;
  const fp: Fn = (x) => dfdx(f, x);
  const crit = findRoots(fp, -4, 4);

  return (
    <SimShell
      hint="A critical point is where f′ = 0. The second-derivative test classifies it instantly: f″ > 0 means a local minimum (a valley), f″ < 0 a local maximum (a peak). Tilt the curve and watch the critical points move and change type."
      canvas={
        <PlaneCanvas ariaLabel="Critical points classified by the second derivative" xDomain={[-4, 4]} yDomain={[-4, 4]}>
          <FunctionCurve className="stroke-primary" f={f} />
          {crit.map((x, i) => (
            <DraggablePoint className="" color={d2fdx2(f, x) > 0 ? "fill-success" : "fill-review"} key={i} onChange={() => undefined} r={6} x={x} y={f(x)} />
          ))}
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="tilt c" max={1} min={-1} onChange={setC} step={0.5} value={c} />
          <Readout>
            <Stat text={`${crit.length} critical point${crit.length === 1 ? "" : "s"} where $f' = 0$`} />
            <Stat text={"Green = minimum (f″>0), red = maximum (f″<0)."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C5.8 — Counting zeros (Rolle between roots)                        */
/* ================================================================== */
export function C5CountingZerosSim() {
  const [c, setC] = React.useState(0);
  const f: Fn = (x) => 0.1 * x * x * x - x + c;
  const fp: Fn = (x) => dfdx(f, x);
  const zeros = findRoots(f, -5, 5);
  const critZeros = findRoots(fp, -5, 5);

  return (
    <SimShell
      hint="Between any two zeros of f, Rolle's theorem forces a zero of f′. So the turning points (orange) cap how many times the graph can cross the axis (green). Raise or lower the curve to gain or lose real roots."
      canvas={
        <PlaneCanvas ariaLabel="Counting real zeros using Rolle's theorem" xDomain={[-5, 5]} yDomain={[-4, 4]}>
          <PlanePolyline className="stroke-rim/40" points={[[-5, 0], [5, 0]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} />
          {critZeros.map((x, i) => (
            <DraggablePoint color="fill-accent" key={`c${i}`} onChange={() => undefined} r={5} x={x} y={f(x)} />
          ))}
          {zeros.map((x, i) => (
            <DraggablePoint color="fill-success" key={`z${i}`} onChange={() => undefined} r={6} x={x} y={0} />
          ))}
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="shift c" max={3} min={-3} onChange={setC} step={0.25} value={c} />
          <Readout>
            <Stat text={`$f(x) = 0.1x^3 - x + ${fmt(c)}$`} />
            <Stat text={`Real zeros: ${zeros.length} (green)`} />
            <Stat text={`Turning points: ${critZeros.length} (orange) — between any two zeros lies one.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C5.9 — Antiderivatives (the +C family)                             */
/* ================================================================== */
export function C5AntiderivativeSim() {
  const f: Fn = (x) => Math.cos(x);
  const [C, setC] = React.useState(0);
  const F = (x: number) => Math.sin(x) + C;

  return (
    <SimShell
      hint="An antiderivative F reverses the derivative: F′ = f. There are infinitely many, differing only by a constant, so they stack as vertical shifts. Every one has the same slope f(x) at each x — slide C to move between them."
      canvas={
        <PlaneCanvas ariaLabel="A family of antiderivatives" gridStep={2} xDomain={[-6, 6]} yDomain={[-4, 4]}>
          {[-2, -1, 1, 2].map((k) => (
            <FunctionCurve className="stroke-rim/30" f={(x) => Math.sin(x) + C + k} key={k} width={1.5} />
          ))}
          <FunctionCurve className="stroke-accent" f={f} width={2} />
          <FunctionCurve className="stroke-primary" f={F} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="constant C" max={3} min={-3} onChange={setC} step={0.5} value={C} />
          <Readout>
            <Stat text={"$f(x) = \\cos x$ (accent)"} />
            <Stat text={`$F(x) = \\sin x + ${fmt(C)}$ (bold), and $F'(x) = f(x)$`} />
            <Stat text={"Faint curves are other members of the +C family."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C5.10 — L'Hopital's rule                                           */
/* ================================================================== */
const C510 = {
  sine: { f: (x: number) => Math.sin(2 * x), g: (x: number) => x, L: 2, label: "\\dfrac{\\sin 2x}{x}", deriv: "\\dfrac{2\\cos 2x}{1}" },
  exp: { f: (x: number) => Math.exp(x) - 1, g: (x: number) => x, L: 1, label: "\\dfrac{e^x - 1}{x}", deriv: "\\dfrac{e^x}{1}" },
  cosine: { f: (x: number) => 1 - Math.cos(x), g: (x: number) => x * x, L: 0.5, label: "\\dfrac{1 - \\cos x}{x^2}", deriv: "\\dfrac{\\sin x}{2x}" }
} as const;

export function C5LHopitalSim() {
  const [which, setWhich] = React.useState<keyof typeof C510>("sine");
  const [x, setX] = React.useState(2);
  const e = C510[which];
  const ratio = e.g(x) !== 0 ? e.f(x) / e.g(x) : Number.NaN;

  return (
    <SimShell
      hint="A 0/0 limit is undefined by substitution, but L'Hopital's rule replaces it with the limit of the derivatives. Slide x toward 0: both f and g vanish, yet their ratio settles onto f′/g′ evaluated at 0."
      canvas={
        <PlaneCanvas ariaLabel="L'Hopital's rule for a 0/0 limit" xDomain={[-4, 4]} yDomain={[-3, 4]}>
          <PlanePolyline className="stroke-accent/50" points={[[-4, e.L], [4, e.L]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={(t) => (Math.abs(t) < 1e-3 ? e.L : e.f(t) / e.g(t))} samples={360} />
          <DraggablePoint color="fill-review" label="x" clamp={(xx) => ({ x: Math.max(-3.5, Math.min(3.5, Math.round(xx * 4) / 4)), y: 0 })} onChange={(xx) => setX(Math.max(-3.5, Math.min(3.5, Math.round(xx * 4) / 4)))} x={x} y={0} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setWhich} options={[{ id: "sine", label: "sin2x/x" }, { id: "exp", label: "(eˣ−1)/x" }, { id: "cosine", label: "(1−cos)/x²" }]} value={which} />
          <Readout>
            <Stat text={`$\\lim_{x\\to 0} ${e.label}$ is $\\tfrac{0}{0}$`} />
            <Stat text={`L'Hopital: $${e.deriv} \\to ${fmt(e.L)}$`} />
            <Stat text={`At $x = ${fmt(x)}$, ratio $= ${Number.isFinite(ratio) ? fmt(ratio) : "0/0"}$`} />
          </Readout>
        </>
      }
    />
  );
}
