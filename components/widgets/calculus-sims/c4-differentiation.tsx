"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import {
  DraggablePoint,
  FunctionCurve,
  PlaneCanvas,
  PlaneCircle,
  PlanePolygon,
  PlanePolyline
} from "@/components/widgets/shared/plane-canvas";
import { Readout, SimShell, Stat, ToggleRow, fmt } from "@/components/widgets/algebra-sims/sim-kit";

// Bespoke simulators for chapter C4 (Differentiable Functions).

/** Central-difference numerical derivative. */
const dfdx = (f: (x: number) => number, x: number) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;

/** Two endpoints of the tangent line to f at x = a, spanning [lo, hi]. */
function tangentPts(f: (x: number) => number, a: number, lo: number, hi: number): Array<[number, number]> {
  const m = dfdx(f, a);
  const fa = f(a);
  return [[lo, fa + m * (lo - a)], [hi, fa + m * (hi - a)]];
}

/* ================================================================== */
/* C4.1 — Tangents and derivatives (secant → tangent)                 */
/* ================================================================== */
export function C4SecantTangentSim() {
  const f = (x: number) => 0.3 * x * x;
  const a = 1;
  const [h, setH] = React.useState(2.5);
  const secantSlope = (f(a + h) - f(a)) / h;
  const trueSlope = dfdx(f, a);
  const sLine: Array<[number, number]> = [
    [-5, f(a) + secantSlope * (-5 - a)],
    [5, f(a) + secantSlope * (5 - a)]
  ];

  return (
    <SimShell
      hint="The derivative is the limit of secant slopes. Shrink the gap h: the line through (a, f(a)) and (a+h, f(a+h)) pivots toward the tangent, and its slope closes in on f′(a)."
      canvas={
        <PlaneCanvas ariaLabel="A secant line approaching the tangent" xDomain={[-5, 5]} yDomain={[-2, 8]}>
          <FunctionCurve className="stroke-rim/50" f={f} />
          <PlanePolyline className="stroke-primary" points={sLine} width={2} />
          <DraggablePoint color="fill-rim" onChange={() => undefined} r={5} x={a} y={f(a)} />
          <DraggablePoint color="fill-accent" onChange={() => undefined} r={5} x={a + h} y={f(a + h)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="gap h" max={3} min={0.25} onChange={setH} step={0.25} value={h} />
          <Readout>
            <Stat text={`Secant slope $= \\dfrac{f(a+h) - f(a)}{h} = ${fmt(secantSlope)}$`} />
            <Stat text={`True derivative $f'(${fmt(a)}) = ${fmt(trueSlope)}$`} />
            <Stat text={`Gap to the tangent: $${fmt(Math.abs(secantSlope - trueSlope))}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.2 — Rules for differentiation (f and f′ together)               */
/* ================================================================== */
const C42 = {
  product: { f: (x: number) => x * Math.sin(x), label: "x\\sin x", rule: "(uv)' = u'v + uv'" },
  quotient: { f: (x: number) => x / (x * x + 1), label: "\\dfrac{x}{x^2+1}", rule: "(u/v)' = \\dfrac{u'v - uv'}{v^2}" },
  chain: { f: (x: number) => Math.sin(x * x), label: "\\sin(x^2)", rule: "(f\\circ g)' = f'(g)\\,g'" }
} as const;

export function C4RulesSim() {
  const [which, setWhich] = React.useState<keyof typeof C42>("product");
  const entry = C42[which];

  return (
    <SimShell
      hint="Each rule turns a built-up function into its derivative. Watch f (bold) and its derivative f′ (accent) together: f′ is positive where f rises, negative where f falls, and zero at every turning point."
      canvas={
        <PlaneCanvas ariaLabel="A function and its derivative" gridStep={2} xDomain={[-6, 6]} yDomain={[-4, 4]}>
          <FunctionCurve className="stroke-primary" f={entry.f} samples={320} />
          <FunctionCurve className="stroke-accent" f={(x) => dfdx(entry.f, x)} samples={320} width={2} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setWhich}
            options={[{ id: "product", label: "Product" }, { id: "quotient", label: "Quotient" }, { id: "chain", label: "Chain" }]}
            value={which}
          />
          <Readout>
            <Stat text={`$f(x) = ${entry.label}$`} />
            <Stat text={`Rule: $${entry.rule}$`} />
            <Stat text={"Accent curve is $f'(x)$."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.3 — Proof of the product rule (an expanding rectangle)          */
/* ================================================================== */
export function C4ProductRuleProofSim() {
  const [u, setU] = React.useState(2.5);
  const [v, setV] = React.useState(2);
  const [d, setD] = React.useState(1.2);
  const corner = d * d;

  return (
    <SimShell
      hint="A product uv is the area of a u-by-v rectangle. Growing each side by a little adds three pieces: a strip v·du, a strip u·dv, and a tiny corner du·dv. As the steps shrink the corner vanishes, leaving d(uv) = u·dv + v·du."
      canvas={
        <PlaneCanvas ariaLabel="The product rule as an expanding rectangle" gridStep={1} showGrid xDomain={[-0.5, 6.5]} yDomain={[-0.5, 6.5]}>
          <PlanePolygon className="fill-primary/20 stroke-primary" points={[[0, 0], [u, 0], [u, v], [0, v]]} />
          <PlanePolygon className="fill-accent/30 stroke-accent" points={[[u, 0], [u + d, 0], [u + d, v], [u, v]]} />
          <PlanePolygon className="fill-success/30 stroke-success" points={[[0, v], [u, v], [u, v + d], [0, v + d]]} />
          <PlanePolygon className="fill-review/40 stroke-review" points={[[u, v], [u + d, v], [u + d, v + d], [u, v + d]]} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="u" max={3.5} min={1} onChange={setU} step={0.5} value={u} />
          <SliderField label="v" max={3.5} min={1} onChange={setV} step={0.5} value={v} />
          <SliderField label="step du = dv" max={1.5} min={0.2} onChange={setD} step={0.1} value={d} />
          <Readout>
            <Stat text={`$\\Delta A = v\\,du + u\\,dv + du\\,dv$`} />
            <Stat text={`$= ${fmt(v * d)} + ${fmt(u * d)} + ${fmt(corner)}$`} />
            <Stat text={`Corner $du\\,dv = ${fmt(corner)} \\to 0$ as the step shrinks.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.4 — Implicit differentiation (the circle)                       */
/* ================================================================== */
export function C4ImplicitSim() {
  const r = 3;
  const [theta, setTheta] = React.useState(0.9);
  const x = r * Math.cos(theta);
  const y = r * Math.sin(theta);
  const slope = Math.abs(y) > 1e-6 ? -x / y : Infinity;
  const tan: Array<[number, number]> = Number.isFinite(slope)
    ? [[x - 4, y + slope * -4], [x + 4, y + slope * 4]]
    : [[x, -5], [x, 5]];

  return (
    <SimShell
      hint="On x² + y² = r² there is no single y = f(x), yet differentiating both sides gives 2x + 2y·y′ = 0, so the tangent slope is y′ = −x/y. Move the point around the circle and the tangent obeys it everywhere."
      canvas={
        <PlaneCanvas ariaLabel="Implicit differentiation on a circle" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <PlaneCircle className="fill-none stroke-primary" r={r} width={2} />
          <PlanePolyline className="stroke-accent" points={tan} width={2} />
          <DraggablePoint color="fill-review" label="(x,y)" onChange={() => undefined} r={6} x={x} y={y} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="angle θ" max={6.2} min={0} onChange={setTheta} step={0.2} value={theta} />
          <Readout>
            <Stat text={`Point $(${fmt(x)},\\ ${fmt(y)})$ on $x^2 + y^2 = 9$`} />
            <Stat text={`$\\dfrac{dy}{dx} = -\\dfrac{x}{y} = ${Number.isFinite(slope) ? fmt(slope) : "\\text{undefined (vertical)}"}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.5 — Differentiability vs continuity (a split function)          */
/* ================================================================== */
export function C4SplitSim() {
  const [m, setM] = React.useState(1.5);
  const left = (x: number) => x * x;
  const right = (x: number) => m * x;
  const leftDeriv = 0; // d/dx x^2 at 0
  const rightDeriv = m;
  const differentiable = Math.abs(leftDeriv - rightDeriv) < 1e-9;

  return (
    <SimShell
      hint="This split function is always continuous at 0 (both pieces meet at the origin), but it is only differentiable when the pieces leave at the same slope. The left piece arrives flat; slide the right slope to 0 to remove the corner."
      canvas={
        <PlaneCanvas ariaLabel="Differentiability of a split function" xDomain={[-4, 4]} yDomain={[-3, 6]}>
          <FunctionCurve className="stroke-primary" f={left} xMax={0} />
          <FunctionCurve className="stroke-accent" f={right} xMin={0} />
          <DraggablePoint color="fill-rim" onChange={() => undefined} r={5} x={0} y={0} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="right slope m" max={3} min={-1} onChange={setM} step={0.5} value={m} />
          <Readout>
            <Stat text={`Left derivative at 0 $= ${fmt(leftDeriv)}$`} />
            <Stat text={`Right derivative at 0 $= ${fmt(rightDeriv)}$`} />
            <Stat text={differentiable ? "Slopes match — differentiable (smooth)." : "Slopes differ — a corner, so not differentiable."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.6 — Linear (tangent line) approximation                         */
/* ================================================================== */
export function C4LinearApproxSim() {
  const f = (x: number) => 0.5 * x * x;
  const [a, setA] = React.useState(1);
  const [x, setX] = React.useState(3);
  const L = (t: number) => f(a) + dfdx(f, a) * (t - a);
  const error = Math.abs(f(x) - L(x));

  return (
    <SimShell
      hint="Near a point a, a curve looks like its tangent line, so f(x) ≈ f(a) + f′(a)(x − a). The approximation is excellent close to a and worsens as you move away — the gap is the vertical error bar."
      canvas={
        <PlaneCanvas ariaLabel="Linear approximation by the tangent line" xDomain={[-5, 5]} yDomain={[-2, 8]}>
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-accent" points={tangentPts(f, a, -5, 5)} width={2} />
          <PlanePolyline className="stroke-review" points={[[x, f(x)], [x, L(x)]]} width={2.5} />
          <DraggablePoint color="fill-rim" label="a" onChange={() => undefined} r={5} x={a} y={f(a)} />
          <DraggablePoint color="fill-success" onChange={() => undefined} r={5} x={x} y={L(x)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="expansion point a" max={3} min={-3} onChange={setA} step={0.5} value={a} />
          <SliderField label="approximate at x" max={4.5} min={-4.5} onChange={setX} step={0.5} value={x} />
          <Readout>
            <Stat text={`$L(x) = f(a) + f'(a)(x-a) = ${fmt(L(x))}$`} />
            <Stat text={`True $f(${fmt(x)}) = ${fmt(f(x))}$`} />
            <Stat text={`Error $= ${fmt(error)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.7 — Rates of change (position and velocity)                     */
/* ================================================================== */
export function C4RatesSim() {
  const s = (t: number) => 4 * t - 0.5 * t * t;
  const v = (t: number) => dfdx(s, t);
  const [t, setT] = React.useState(2);

  return (
    <SimShell
      hint="The derivative is a rate of change. For a thrown ball with height s(t), the slope of s is the velocity v(t) = s′(t). Slide time: the velocity falls to zero exactly at the top, where the height is greatest."
      canvas={
        <PlaneCanvas ariaLabel="Position and velocity over time" gridStep={2} xDomain={[-0.5, 8.5]} yDomain={[-5, 9]}>
          <FunctionCurve className="stroke-primary" f={s} xMax={8} xMin={0} />
          <FunctionCurve className="stroke-accent" f={v} xMax={8} xMin={0} width={2} />
          <PlanePolyline className="stroke-rim/40" points={[[t, -5], [t, 9]]} width={1.5} />
          <DraggablePoint color="fill-primary" onChange={() => undefined} r={5} x={t} y={s(t)} />
          <DraggablePoint color="fill-accent" onChange={() => undefined} r={5} x={t} y={v(t)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="time t" max={8} min={0} onChange={setT} step={0.25} value={t} />
          <Readout>
            <Stat text={`Height $s(t) = 4t - 0.5t^2 = ${fmt(s(t))}$`} />
            <Stat text={`Velocity $v(t) = s'(t) = ${fmt(v(t))}$`} />
            <Stat text={v(t) > 0 ? "Rising." : v(t) < 0 ? "Falling." : "At the top — velocity 0."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C4.8 — Stationary points                                           */
/* ================================================================== */
export function C4StationarySim() {
  const [k, setK] = React.useState(2);
  const f = (x: number) => (x * x * x) / 3 - k * x;
  const fp = (x: number) => x * x - k;
  const root = Math.sqrt(Math.max(0, k));

  return (
    <SimShell
      hint="A stationary point is where the tangent is flat, i.e. f′(x) = 0. The accent curve is f′: wherever it crosses the axis the bold curve f levels off — a maximum when f′ falls through zero, a minimum when it rises through."
      canvas={
        <PlaneCanvas ariaLabel="Stationary points where the derivative is zero" gridStep={2} xDomain={[-4, 4]} yDomain={[-5, 5]}>
          <FunctionCurve className="stroke-primary" f={f} />
          <FunctionCurve className="stroke-accent" f={fp} width={2} />
          {k > 0 ? (
            <>
              <DraggablePoint color="fill-review" label="max" onChange={() => undefined} r={6} x={-root} y={f(-root)} />
              <DraggablePoint color="fill-success" label="min" onChange={() => undefined} r={6} x={root} y={f(root)} />
            </>
          ) : null}
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="parameter k" max={4} min={0} onChange={setK} step={0.5} value={k} />
          <Readout>
            <Stat text={`$f(x) = \\tfrac{1}{3}x^3 - ${fmt(k)}x,\\quad f'(x) = x^2 - ${fmt(k)}$`} />
            <Stat text={k > 0 ? `Stationary at $x = \\pm${fmt(root)}$` : "f′ = x² ≥ 0: a flat inflection at x = 0, no max or min."} />
            <Stat text={k > 0 ? `Max at $x = -${fmt(root)}$, min at $x = ${fmt(root)}$` : ""} />
          </Readout>
        </>
      }
    />
  );
}
