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
import { type Fn, integrate } from "./calc-utils";

// Bespoke simulators for chapter C8 (Integration).

/** Polygon points tracing under y = f(x) from a to b, closed to the axis. */
function areaUnder(f: Fn, a: number, b: number, steps = 64): Array<[number, number]> {
  const pts: Array<[number, number]> = [[a, 0]];
  for (let i = 0; i <= steps; i += 1) {
    const x = a + ((b - a) * i) / steps;
    pts.push([x, f(x)]);
  }
  pts.push([b, 0]);
  return pts;
}

/** Sign-coloured vertical strips between f and the axis from a to b. */
function SignedStrips({ f, a, b, dx = 0.1 }: { f: Fn; a: number; b: number; dx?: number }) {
  const strips: React.ReactNode[] = [];
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  let i = 0;
  for (let x = lo; x < hi - 1e-9; x += dx) {
    const x2 = Math.min(hi, x + dx);
    const mid = (x + x2) / 2;
    const positive = f(mid) >= 0;
    strips.push(
      <PlanePolygon
        className={positive ? "fill-success/30 stroke-none" : "fill-review/30 stroke-none"}
        key={i++}
        points={[[x, 0], [x2, 0], [x2, f(x2)], [x, f(x)]]}
        width={0}
      />
    );
  }
  return <>{strips}</>;
}

/* ================================================================== */
/* C8.1 — Area and the Riemann integral                               */
/* ================================================================== */
export function C8RiemannSim() {
  const f: Fn = (x) => 0.2 * x * x + 1;
  const [n, setN] = React.useState(6);
  const [rule, setRule] = React.useState<"left" | "right" | "midpoint">("left");
  const a = 0;
  const b = 4;
  const w = (b - a) / n;
  const rects = Array.from({ length: n }, (_, i) => {
    const xi = a + i * w;
    const sample = rule === "left" ? xi : rule === "right" ? xi + w : xi + w / 2;
    return { xi, h: f(sample) };
  });
  const estimate = rects.reduce((s, r) => s + r.h * w, 0);
  const exact = integrate(f, a, b);

  return (
    <SimShell
      hint="The area under a curve is approximated by thin rectangles. Each one's height is read off the curve at the left edge, right edge, or midpoint. Add more rectangles and the staircase hugs the curve — the estimate converges to the true integral."
      canvas={
        <PlaneCanvas ariaLabel="Riemann-sum rectangles under a curve" xDomain={[-1, 5]} yDomain={[-1, 6]}>
          {rects.map((r, i) => (
            <PlanePolygon className="fill-accent/20 stroke-accent/60" key={i} points={[[r.xi, 0], [r.xi + w, 0], [r.xi + w, r.h], [r.xi, r.h]]} />
          ))}
          <FunctionCurve className="stroke-primary" f={f} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setRule} options={[{ id: "left", label: "Left" }, { id: "right", label: "Right" }, { id: "midpoint", label: "Midpoint" }]} value={rule} />
          <SliderField label="rectangles n" max={20} min={1} onChange={(v) => setN(Math.round(v))} step={1} value={n} />
          <Readout>
            <Stat text={`Rectangle estimate $= ${fmt(estimate)}$`} />
            <Stat text={`Exact $\\int_0^4 f\\,dx = ${fmt(exact)}$`} />
            <Stat text={`Error $= ${fmt(Math.abs(estimate - exact))}$ — shrinks as $n$ grows.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.2 — Upper and lower (Darboux) sums squeeze the area             */
/* ================================================================== */
export function C8DarbouxSim() {
  const f: Fn = (x) => 0.15 * x * x + 0.5;
  const [n, setN] = React.useState(5);
  const a = 0;
  const b = 4;
  const w = (b - a) / n;
  const cells = Array.from({ length: n }, (_, i) => a + i * w);
  const lower = cells.reduce((s, xi) => s + f(xi) * w, 0);
  const upper = cells.reduce((s, xi) => s + f(xi + w) * w, 0);
  const exact = integrate(f, a, b);

  return (
    <SimShell
      hint="For an increasing function the lowest point of each strip is its left edge and the highest is its right edge. The lower sum (filled) underestimates the area, the upper sum (outlined) overestimates it, and the two squeeze together onto the integral as the strips narrow."
      canvas={
        <PlaneCanvas ariaLabel="Upper and lower Darboux sums" xDomain={[-1, 5]} yDomain={[-1, 6]}>
          {cells.map((xi, i) => (
            <PlanePolygon className="fill-success/20 stroke-success/50" key={`lo${i}`} points={[[xi, 0], [xi + w, 0], [xi + w, f(xi)], [xi, f(xi)]]} />
          ))}
          {cells.map((xi, i) => (
            <PlanePolygon className="fill-none stroke-review/60" key={`up${i}`} points={[[xi, 0], [xi + w, 0], [xi + w, f(xi + w)], [xi, f(xi + w)]]} />
          ))}
          <FunctionCurve className="stroke-primary" f={f} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="subdivisions n" max={20} min={1} onChange={(v) => setN(Math.round(v))} step={1} value={n} />
          <Readout>
            <Stat text={`Lower sum $= ${fmt(lower)}$, upper sum $= ${fmt(upper)}$`} />
            <Stat text={`Gap $= ${fmt(upper - lower)}$`} />
            <Stat text={`Both converge to $\\int_0^4 f = ${fmt(exact)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.3 — Signed area                                                 */
/* ================================================================== */
export function C8SignedAreaSim() {
  const f: Fn = (x) => Math.sin(x);
  const [b, setB] = React.useState(4);
  const net = integrate(f, 0, b);

  return (
    <SimShell
      hint="An integral measures signed area: pieces above the x-axis count as positive, pieces below count as negative. As the upper limit passes π the curve dips below the axis and the running total starts to shrink."
      canvas={
        <PlaneCanvas ariaLabel="Signed area under the sine curve" gridStep={1} xDomain={[-0.3, 6.5]} yDomain={[-1.5, 1.5]}>
          <SignedStrips a={0} b={b} f={f} />
          <FunctionCurve className="stroke-primary" f={f} samples={320} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="upper limit b" max={6.2} min={0} onChange={setB} step={0.2} value={b} />
          <Readout>
            <Stat text={`$\\int_0^{${fmt(b)}} \\sin x\\,dx = ${fmt(net)}$`} />
            <Stat text={"Green area is positive, red area is negative."} />
            <Stat text={"The sign flips where the curve crosses the axis (at $x=\\pi$)."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.4 — Additivity over a split point                               */
/* ================================================================== */
export function C8AdditivitySim() {
  const f: Fn = (x) => 0.1 * x * x + 1;
  const [c, setC] = React.useState(2.5);
  const a1 = integrate(f, 0, c);
  const a2 = integrate(f, c, 5);
  const total = integrate(f, 0, 5);

  return (
    <SimShell
      hint="Splitting the interval splits the area: the integral from 0 to 5 is the integral from 0 to c plus the integral from c to 5. Slide the split point and the two coloured pieces always add back to the whole."
      canvas={
        <PlaneCanvas ariaLabel="Additivity of the integral over a split point" xDomain={[-1, 6]} yDomain={[-1, 6]}>
          <PlanePolygon className="fill-primary/20 stroke-none" points={areaUnder(f, 0, c)} width={0} />
          <PlanePolygon className="fill-accent/20 stroke-none" points={areaUnder(f, c, 5)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-rim/50" points={[[c, 0], [c, f(c)]]} width={1.5} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="split point c" max={4.5} min={0.5} onChange={setC} step={0.5} value={c} />
          <Readout>
            <Stat text={`$\\int_0^{${fmt(c)}} f = ${fmt(a1)}$`} />
            <Stat text={`$\\int_{${fmt(c)}}^{5} f = ${fmt(a2)}$`} />
            <Stat text={`Sum $= ${fmt(a1 + a2)} = \\int_0^5 f = ${fmt(total)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.5 — First Fundamental Theorem (accumulation)                    */
/* ================================================================== */
export function C8Ftc1Sim() {
  const f: Fn = (x) => 0.4 * Math.sin(x) + 0.8;
  const [x, setX] = React.useState(3);
  const A = (t: number) => integrate(f, 0, t);
  const accum: Array<[number, number]> = [];
  for (let t = 0; t <= 6.01; t += 0.1) accum.push([t, A(t)]);

  return (
    <SimShell
      hint="The accumulation function A(x) is the running area under f from 0 up to x. The First Fundamental Theorem says its rate of growth is f itself: A′(x) = f(x). Where f is large, the green area piles up quickly and A climbs steeply."
      canvas={
        <PlaneCanvas ariaLabel="The accumulation function and its integrand" gridStep={1} xDomain={[-0.5, 6.5]} yDomain={[-1, 5]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={areaUnder(f, 0, x)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-success" points={accum} width={2.5} />
          <DraggablePoint color="fill-success" label="A(x)" onChange={() => undefined} r={6} x={x} y={A(x)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="x" max={6} min={0} onChange={setX} step={0.2} value={x} />
          <Readout>
            <Stat text={`$A(x) = \\int_0^{${fmt(x)}} f = ${fmt(A(x))}$`} />
            <Stat text={`$A'(x) = f(x) = ${fmt(f(x))}$`} />
            <Stat text={"The slope of the accumulation curve equals the height of $f$."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.6 — Second Fundamental Theorem (evaluate via antiderivative)    */
/* ================================================================== */
export function C8Ftc2Sim() {
  const f: Fn = (x) => Math.cos(x) + 1;
  const F: Fn = (x) => Math.sin(x) + x;
  const [b, setB] = React.useState(3);
  const Fcurve: Array<[number, number]> = [];
  for (let t = 0; t <= 6.01; t += 0.1) Fcurve.push([t, F(t)]);
  const value = F(b) - F(0);

  return (
    <SimShell
      hint="Rather than summing rectangles, find any antiderivative F and subtract: the area from a to b equals F(b) − F(a). The green area under f matches the rise of the antiderivative F between the two limits."
      canvas={
        <PlaneCanvas ariaLabel="Evaluating an integral with an antiderivative" gridStep={1} xDomain={[-0.5, 6.5]} yDomain={[-1, 8]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={areaUnder(f, 0, b)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-success" points={Fcurve} width={2.5} />
          <DraggablePoint color="fill-rim" onChange={() => undefined} r={5} x={0} y={F(0)} />
          <DraggablePoint color="fill-success" onChange={() => undefined} r={5} x={b} y={F(b)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="upper limit b" max={6} min={0} onChange={setB} step={0.2} value={b} />
          <Readout>
            <Stat text={`$\\int_0^{${fmt(b)}} f = F(${fmt(b)}) - F(0)$`} />
            <Stat text={`$= ${fmt(F(b))} - ${fmt(F(0))} = ${fmt(value)}$`} />
            <Stat text={`Numeric area $= ${fmt(integrate(f, 0, b))}$ — they agree.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.7 — Indefinite integrals (the +C family)                        */
/* ================================================================== */
const C87 = {
  square: { f: (x: number) => x * x, F: (x: number) => (x * x * x) / 3, eq: "\\int x^2\\,dx = \\tfrac{1}{3}x^3 + C" },
  cos: { f: (x: number) => Math.cos(x), F: (x: number) => Math.sin(x), eq: "\\int \\cos x\\,dx = \\sin x + C" },
  linear: { f: (x: number) => x, F: (x: number) => (x * x) / 2, eq: "\\int x\\,dx = \\tfrac{1}{2}x^2 + C" }
} as const;

export function C8IndefiniteSim() {
  const [which, setWhich] = React.useState<keyof typeof C87>("square");
  const [C, setC] = React.useState(0);
  const e = C87[which];

  return (
    <SimShell
      hint="An indefinite integral has no limits, so it returns a whole family of antiderivatives differing by a constant C. Every member has the same shape and the same slope f(x) at each point — they are just vertical shifts of one another."
      canvas={
        <PlaneCanvas ariaLabel="A family of antiderivatives" xDomain={[-4, 4]} yDomain={[-4, 4]}>
          {[-2, -1, 1, 2].map((k) => (
            <FunctionCurve className="stroke-rim/30" f={(x) => e.F(x) + C + k} key={k} width={1.5} />
          ))}
          <FunctionCurve className="stroke-accent" f={e.f} width={2} />
          <FunctionCurve className="stroke-primary" f={(x) => e.F(x) + C} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setWhich} options={[{ id: "square", label: "x²" }, { id: "cos", label: "cos x" }, { id: "linear", label: "x" }]} value={which} />
          <SliderField label="constant C" max={3} min={-3} onChange={setC} step={0.5} value={C} />
          <Readout>
            <Stat text={`$${e.eq}$`} />
            <Stat text={`Integrand $f$ is the accent curve; $F + ${fmt(C)}$ is bold.`} />
            <Stat text={"The faint curves are other members of the $+C$ family."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.8 — Substitution                                                */
/* ================================================================== */
export function C8SubstitutionSim() {
  const h: Fn = (x) => 2 * x * Math.cos(x * x);
  const anti: Fn = (x) => Math.sin(x * x);
  const [b, setB] = React.useState(1.2);
  const antiCurve: Array<[number, number]> = [];
  for (let t = 0; t <= 1.45; t += 0.05) antiCurve.push([t, anti(t)]);

  return (
    <SimShell
      hint="Substitution spots an inner function and its derivative. Here u = x² gives du = 2x dx, turning ∫2x·cos(x²)dx into the easy ∫cos u du = sin u. So the running area under the integrand is exactly sin(x²)."
      canvas={
        <PlaneCanvas ariaLabel="Integration by substitution" xDomain={[-0.3, 2.0]} yDomain={[-1.3, 1.3]}>
          <SignedStrips a={0} b={b} dx={0.05} f={h} />
          <FunctionCurve className="stroke-primary" f={h} samples={320} xMax={1.42} />
          <PlanePolyline className="stroke-accent" points={antiCurve} width={2} />
          <DraggablePoint color="fill-accent" label="sin(b²)" onChange={() => undefined} r={6} x={b} y={anti(b)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="upper limit b" max={1.4} min={0} onChange={setB} step={0.1} value={b} />
          <Readout>
            <Stat text={"Let $u = x^2$, so $du = 2x\\,dx$."} />
            <Stat text={"$\\int 2x\\cos(x^2)\\,dx = \\int \\cos u\\,du = \\sin(x^2)$"} />
            <Stat text={`Area to $b$: $\\sin(b^2) = ${fmt(anti(b))}$, matches $${fmt(integrate(h, 0, b))}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.9 — Integration by parts (area picture)                         */
/* ================================================================== */
export function C8ByPartsSim() {
  const v: Fn = (u) => 1 + 0.3 * u * u;
  const [U, setU] = React.useState(2.5);
  const vU = v(U);
  const underCurve: Array<[number, number]> = [[0, 0]];
  for (let u = 0; u <= U + 1e-9; u += U / 60) underCurve.push([u, v(u)]);
  underCurve.push([U, 0]);
  const leftCurve: Array<[number, number]> = [[0, 0]];
  for (let u = 0; u <= U + 1e-9; u += U / 60) leftCurve.push([u, v(u)]);
  leftCurve.push([0, vU]);
  const intVdu = integrate(v, 0, U);
  const uv = U * vU;
  const intUdv = uv - intVdu;

  return (
    <SimShell
      hint="Integration by parts is one rectangle split two ways. The whole rectangle u·v is the area under the curve (∫v du, green) plus the area to its left (∫u dv, orange). Rearranging gives ∫u dv = uv − ∫v du."
      canvas={
        <PlaneCanvas ariaLabel="Integration by parts as a rectangle of two areas" gridStep={1} xDomain={[-0.5, 4]} yDomain={[-0.5, 5]}>
          <PlanePolygon className="fill-success/25 stroke-success/50" points={underCurve} />
          <PlanePolygon className="fill-accent/25 stroke-accent/50" points={leftCurve} />
          <PlanePolygon className="fill-none stroke-rim" points={[[0, 0], [U, 0], [U, vU], [0, vU]]} width={1.5} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="u limit U" max={3.5} min={1.5} onChange={setU} step={0.5} value={U} />
          <Readout>
            <Stat text={`$uv = ${fmt(uv)}$ (the rectangle)`} />
            <Stat text={`$\\int v\\,du = ${fmt(intVdu)}$ (green)`} />
            <Stat text={`$\\int u\\,dv = uv - \\int v\\,du = ${fmt(intUdv)}$ (orange)`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.10 — Improper integrals                                         */
/* ================================================================== */
export function C8ImproperSim() {
  const [p, setP] = React.useState(2);
  const [b, setB] = React.useState(4);
  const f: Fn = (x) => 1 / Math.pow(x, p);
  const area = integrate(f, 1, b);
  const converges = p > 1;

  return (
    <SimShell
      hint="An improper integral runs to infinity. The tail area ∫₁ᵇ x⁻ᵖ dx keeps growing as b increases, but whether it settles to a finite value depends on p: it converges to 1/(p−1) when p > 1, and diverges when p ≤ 1."
      canvas={
        <PlaneCanvas ariaLabel="An improper integral tail" gridStep={1} xDomain={[0, 6.5]} yDomain={[-0.2, 2.2]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={areaUnder(f, 1, b)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} samples={360} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="power p" max={3} min={0.5} onChange={setP} step={0.25} value={p} />
          <SliderField label="upper limit b" max={6} min={2} onChange={(v) => setB(Math.round(v))} step={1} value={b} />
          <Readout>
            <Stat text={`$\\int_1^{${fmt(b)}} x^{-${fmt(p)}}\\,dx = ${fmt(area)}$`} />
            <Stat text={converges ? `Converges: as $b\\to\\infty$, value $\\to \\dfrac{1}{p-1} = ${fmt(1 / (p - 1))}$` : "Diverges: the area grows without bound."} />
            <Stat text={`Here $p = ${fmt(p)}$, so the integral ${converges ? "converges" : "diverges"}.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.11 — Comparison test                                            */
/* ================================================================== */
export function C8ComparisonSim() {
  const f: Fn = (x) => 1 / (x * x + 1);
  const g: Fn = (x) => 1 / (x * x);
  const [b, setB] = React.useState(3);

  return (
    <SimShell
      hint="To judge a hard integral, trap it under an easier one. Here 0 < 1/(x²+1) ≤ 1/x² for x ≥ 1, and ∫1/x² converges — so the smaller area under f must converge too. Comparison decides convergence without computing the integral exactly."
      canvas={
        <PlaneCanvas ariaLabel="Comparison test for convergence" gridStep={1} xDomain={[0, 4.5]} yDomain={[-0.1, 1.4]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={areaUnder(f, 1, b)} width={0} />
          <FunctionCurve className="stroke-review" f={g} samples={320} />
          <FunctionCurve className="stroke-primary" f={f} samples={320} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="upper limit b" max={4} min={1.2} onChange={setB} step={0.2} value={b} />
          <Readout>
            <Stat text={"For $x\\ge 1$: $\\dfrac{1}{x^2+1} \\le \\dfrac{1}{x^2}$"} />
            <Stat text={`$\\int_1^{${fmt(b)}} \\dfrac{1}{x^2+1} = ${fmt(integrate(f, 1, b))}$`} />
            <Stat text={`$\\int_1^{${fmt(b)}} \\dfrac{1}{x^2} = ${fmt(integrate(g, 1, b))}$ — converges, so $f$ does too.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C8.12 — Functions defined by integrals                             */
/* ================================================================== */
export function C8IntegralFunctionSim() {
  const f: Fn = (t) => Math.exp(-t * t);
  const [x, setX] = React.useState(1);
  const G = (s: number) => integrate(f, 0, s);
  const gCurve: Array<[number, number]> = [];
  for (let s = -2.5; s <= 2.5; s += 0.1) gCurve.push([s, G(s)]);

  return (
    <SimShell
      hint="Not every function has a formula. G(x) = ∫₀ˣ e^(−t²) dt cannot be written with elementary functions, yet it is a perfectly good function — defined directly by accumulated area. By the Fundamental Theorem its derivative is simply e^(−x²)."
      canvas={
        <PlaneCanvas ariaLabel="A function defined by an integral" xDomain={[-2.6, 2.6]} yDomain={[-1.2, 1.4]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={x >= 0 ? areaUnder(f, 0, x) : areaUnder(f, x, 0)} width={0} />
          <FunctionCurve className="stroke-accent" f={f} samples={320} />
          <PlanePolyline className="stroke-primary" points={gCurve} width={2.5} />
          <DraggablePoint color="fill-primary" label="G(x)" onChange={() => undefined} r={6} x={x} y={G(x)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="x" max={2.5} min={-2.5} onChange={setX} step={0.1} value={x} />
          <Readout>
            <Stat text={"$G(x) = \\int_0^x e^{-t^2}\\,dt$ has no elementary formula."} />
            <Stat text={`$G(${fmt(x)}) = ${fmt(G(x))}$`} />
            <Stat text={`By the FTC, $G'(x) = e^{-x^2} = ${fmt(f(x))}$.`} />
          </Readout>
        </>
      }
    />
  );
}
