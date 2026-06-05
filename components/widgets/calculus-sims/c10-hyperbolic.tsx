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
import { type Fn, dfdx, integrate } from "./calc-utils";

// Bespoke simulators for chapter C10 (Hyperbolic Functions).

function areaUnder(f: Fn, a: number, b: number, steps = 64): Array<[number, number]> {
  const pts: Array<[number, number]> = [[a, 0]];
  for (let i = 0; i <= steps; i += 1) {
    const x = a + ((b - a) * i) / steps;
    pts.push([x, f(x)]);
  }
  pts.push([b, 0]);
  return pts;
}

/* ================================================================== */
/* C10.1 — Hyperbolic sine and cosine                                 */
/* ================================================================== */
export function C10SinhCoshSim() {
  const [x, setX] = React.useState(1);

  return (
    <SimShell
      hint="Hyperbolic cosine and sine are built from the two halves of the exponential: cosh x = (eˣ + e⁻ˣ)/2 averages them (an even curve), while sinh x = (eˣ − e⁻ˣ)/2 takes their difference (an odd curve)."
      canvas={
        <PlaneCanvas ariaLabel="Hyperbolic sine and cosine built from exponentials" xDomain={[-3, 3]} yDomain={[-4, 4]}>
          <FunctionCurve className="stroke-rim/40" f={(t) => Math.exp(t) / 2} width={1.5} />
          <FunctionCurve className="stroke-rim/40" f={(t) => Math.exp(-t) / 2} width={1.5} />
          <FunctionCurve className="stroke-primary" f={Math.cosh} />
          <FunctionCurve className="stroke-accent" f={Math.sinh} />
          <DraggablePoint color="fill-primary" label="cosh" onChange={() => undefined} r={5} x={x} y={Math.cosh(x)} />
          <DraggablePoint color="fill-accent" label="sinh" onChange={() => undefined} r={5} x={x} y={Math.sinh(x)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="x" max={2.5} min={-2.5} onChange={setX} step={0.25} value={x} />
          <Readout>
            <Stat text={`$\\cosh x = \\dfrac{e^x + e^{-x}}{2} = ${fmt(Math.cosh(x))}$`} />
            <Stat text={`$\\sinh x = \\dfrac{e^x - e^{-x}}{2} = ${fmt(Math.sinh(x))}$`} />
            <Stat text={"cosh is even (symmetric); sinh is odd."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.2 — Other hyperbolic functions                                 */
/* ================================================================== */
const C102 = {
  tanh: { f: (x: number) => Math.tanh(x), label: "\\tanh x = \\dfrac{\\sinh x}{\\cosh x}", note: "Squashed between the asymptotes $y = \\pm 1$." },
  sech: { f: (x: number) => 1 / Math.cosh(x), label: "\\operatorname{sech} x = \\dfrac{1}{\\cosh x}", note: "A bell peaking at $1$, never negative." },
  coth: { f: (x: number) => 1 / Math.tanh(x), label: "\\coth x = \\dfrac{\\cosh x}{\\sinh x}", note: "Undefined at $0$; asymptotes $y = \\pm 1$." }
} as const;

export function C10OtherHyperbolicSim() {
  const [which, setWhich] = React.useState<keyof typeof C102>("tanh");
  const e = C102[which];

  return (
    <SimShell
      hint="The remaining hyperbolic functions are ratios of cosh and sinh, exactly mirroring tan, sec and cot. tanh flattens toward ±1, sech is a positive bell, and coth blows up at the origin."
      canvas={
        <PlaneCanvas ariaLabel="Other hyperbolic functions" gridStep={1} xDomain={[-4, 4]} yDomain={[-2.5, 2.5]}>
          <PlanePolyline className="stroke-rim/30" points={[[-4, 1], [4, 1]]} width={1} />
          <PlanePolyline className="stroke-rim/30" points={[[-4, -1], [4, -1]]} width={1} />
          {which === "coth" ? (
            <>
              <FunctionCurve className="stroke-primary" f={e.f} samples={300} xMax={-0.05} />
              <FunctionCurve className="stroke-primary" f={e.f} samples={300} xMin={0.05} />
            </>
          ) : (
            <FunctionCurve className="stroke-primary" f={e.f} samples={300} />
          )}
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setWhich} options={[{ id: "tanh", label: "tanh" }, { id: "sech", label: "sech" }, { id: "coth", label: "coth" }]} value={which} />
          <Readout>
            <Stat text={`$${e.label}$`} />
            <Stat text={e.note} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.3 — The fundamental hyperbolic identity                        */
/* ================================================================== */
export function C10IdentitySim() {
  const [t, setT] = React.useState(1);
  const branch: Array<[number, number]> = [];
  for (let s = -2; s <= 2; s += 0.05) branch.push([Math.cosh(s), Math.sinh(s)]);
  const px = Math.cosh(t);
  const py = Math.sinh(t);

  return (
    <SimShell
      hint="Just as (cos t, sin t) traces the unit circle x² + y² = 1, the point (cosh t, sinh t) traces the unit hyperbola x² − y² = 1. That is the fundamental identity cosh²t − sinh²t = 1 — the source of the name 'hyperbolic'."
      canvas={
        <PlaneCanvas ariaLabel="The point (cosh t, sinh t) on the unit hyperbola" xDomain={[-1, 5]} yDomain={[-3, 3]}>
          <PlanePolyline className="stroke-primary" points={branch} width={2.5} />
          <PlanePolyline className="stroke-rim/40" points={[[0, 0], [px, py]]} width={1.5} />
          <DraggablePoint color="fill-review" label="(cosh t, sinh t)" onChange={() => undefined} r={6} x={px} y={py} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="parameter t" max={2} min={-2} onChange={setT} step={0.1} value={t} />
          <Readout>
            <Stat text={`$\\cosh t = ${fmt(px)},\\ \\sinh t = ${fmt(py)}$`} />
            <Stat text={`$\\cosh^2 t - \\sinh^2 t = ${fmt(px * px - py * py)}$`} />
            <Stat text={"The point always lies on $x^2 - y^2 = 1$."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.4 — Hyperbolic derivatives                                     */
/* ================================================================== */
export function C10DerivativeSim() {
  const [which, setWhich] = React.useState<"sinh" | "cosh">("sinh");
  const f: Fn = which === "sinh" ? Math.sinh : Math.cosh;
  const deriv = which === "sinh" ? "\\cosh x" : "\\sinh x";

  return (
    <SimShell
      hint="Hyperbolic derivatives mirror the trig ones but with no minus signs: d/dx sinh x = cosh x and d/dx cosh x = sinh x. The accent curve is the derivative — note it is the other hyperbolic function, always with a plus sign."
      canvas={
        <PlaneCanvas ariaLabel="Derivatives of hyperbolic functions" xDomain={[-2.5, 2.5]} yDomain={[-4, 4]}>
          <FunctionCurve className="stroke-primary" f={f} />
          <FunctionCurve className="stroke-accent" f={(x) => dfdx(f, x)} width={2} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setWhich} options={[{ id: "sinh", label: "sinh x" }, { id: "cosh", label: "cosh x" }]} value={which} />
          <Readout>
            <Stat text={`$\\dfrac{d}{dx}\\,${which} x = ${deriv}$`} />
            <Stat text={"The accent curve is the derivative."} />
            <Stat text={"No minus sign, unlike $\\frac{d}{dx}\\cos x = -\\sin x$."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.5 — Inverse hyperbolic functions                               */
/* ================================================================== */
const C105 = {
  arcsinh: { f: Math.sinh, inv: Math.asinh, dom: [-3, 3] as [number, number], label: "\\sinh^{-1} x = \\ln(x + \\sqrt{x^2+1})" },
  arctanh: { f: Math.tanh, inv: Math.atanh, dom: [-2.5, 2.5] as [number, number], label: "\\tanh^{-1} x = \\tfrac12\\ln\\dfrac{1+x}{1-x}" }
} as const;

export function C10InverseSim() {
  const [which, setWhich] = React.useState<keyof typeof C105>("arcsinh");
  const e = C105[which];

  return (
    <SimShell
      hint="Because sinh and tanh are one-to-one, they have inverses — and each can be written with logarithms, since the hyperbolic functions are built from exponentials. The inverse is the reflection across y = x."
      canvas={
        <PlaneCanvas ariaLabel="A hyperbolic function and its inverse" xDomain={[-3.5, 3.5]} yDomain={[-3.5, 3.5]}>
          <PlanePolyline className="stroke-rim/40" points={[[-3.5, -3.5], [3.5, 3.5]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={e.f} xMax={e.dom[1]} xMin={e.dom[0]} />
          <FunctionCurve className="stroke-accent" f={e.inv} samples={300} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setWhich} options={[{ id: "arcsinh", label: "sinh⁻¹" }, { id: "arctanh", label: "tanh⁻¹" }]} value={which} />
          <Readout>
            <Stat text={`$${e.label}$`} />
            <Stat text={"Bold is the function; accent is its inverse (reflected across $y=x$)."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.6 — Integration leading to inverse hyperbolic functions        */
/* ================================================================== */
export function C10IntegrationSim() {
  const f: Fn = (x) => 1 / Math.sqrt(x * x + 1);
  const [b, setB] = React.useState(2);
  const invCurve: Array<[number, number]> = [];
  for (let x = -3; x <= 3; x += 0.05) invCurve.push([x, Math.asinh(x)]);

  return (
    <SimShell
      hint="Integrals with √(x²+1) in the denominator produce inverse hyperbolic functions: ∫1/√(x²+1) dx = sinh⁻¹x = ln(x + √(x²+1)). The accumulated area under the bell-shaped integrand is exactly sinh⁻¹b."
      canvas={
        <PlaneCanvas ariaLabel="Integrating to an inverse hyperbolic function" gridStep={1} xDomain={[-3, 3]} yDomain={[-2, 2]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={areaUnder(f, 0, b)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} samples={300} />
          <PlanePolyline className="stroke-accent" points={invCurve} width={2} />
          <DraggablePoint color="fill-accent" label="sinh⁻¹b" onChange={() => undefined} r={6} x={b} y={Math.asinh(b)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="upper limit b" max={3} min={-3} onChange={setB} step={0.2} value={b} />
          <Readout>
            <Stat text={"$\\displaystyle\\int_0^b \\dfrac{dx}{\\sqrt{x^2+1}} = \\sinh^{-1} b$"} />
            <Stat text={`$\\sinh^{-1}(${fmt(b)}) = ${fmt(Math.asinh(b))}$`} />
            <Stat text={`Numeric area $= ${fmt(integrate(f, 0, b))}$ — they agree.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.7 — Circle vs hyperbola (the parallel)                         */
/* ================================================================== */
export function C10ComparisonSim() {
  const [t, setT] = React.useState(1);
  const hyp: Array<[number, number]> = [];
  for (let s = -1.8; s <= 1.8; s += 0.05) hyp.push([Math.cosh(s), Math.sinh(s)]);
  const cx = Math.cos(t);
  const cy = Math.sin(t);
  const hx = Math.cosh(t);
  const hy = Math.sinh(t);

  return (
    <SimShell
      hint="The hyperbolic functions shadow the circular ones at every turn. (cos t, sin t) runs around the unit circle; (cosh t, sinh t) runs along the unit hyperbola. In both, the parameter t equals twice the area of the swept sector."
      canvas={
        <PlaneCanvas ariaLabel="The unit circle and unit hyperbola side by side" xDomain={[-2, 4.5]} yDomain={[-2.5, 2.5]}>
          <PlaneCircle className="fill-none stroke-accent/60" r={1} width={2} />
          <PlanePolyline className="stroke-primary" points={hyp} width={2.5} />
          <PlanePolyline className="stroke-rim/40" points={[[0, 0], [cx, cy]]} width={1.5} />
          <PlanePolyline className="stroke-rim/40" points={[[0, 0], [hx, hy]]} width={1.5} />
          <DraggablePoint color="fill-accent" label="(cos t, sin t)" onChange={() => undefined} r={5} x={cx} y={cy} />
          <DraggablePoint color="fill-primary" label="(cosh t, sinh t)" onChange={() => undefined} r={5} x={hx} y={hy} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="parameter t" max={1.8} min={-1.8} onChange={setT} step={0.1} value={t} />
          <Readout>
            <Stat text={`Circle: $\\cos^2 t + \\sin^2 t = ${fmt(cx * cx + cy * cy)}$`} />
            <Stat text={`Hyperbola: $\\cosh^2 t - \\sinh^2 t = ${fmt(hx * hx - hy * hy)}$`} />
            <Stat text={"In both, $t$ is twice the swept sector's area."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C10.8 — The catenary (a hanging chain)                             */
/* ================================================================== */
export function C10CatenarySim() {
  const [a, setA] = React.useState(1.5);
  const cat: Fn = (x) => a * Math.cosh(x / a);
  const para: Fn = (x) => a + (x * x) / (2 * a);

  return (
    <SimShell
      hint="A chain hanging under its own weight does not form a parabola — it forms a catenary, y = a cosh(x/a). The faint parabola matches it near the bottom but the cosh curve climbs more steeply at the sides."
      canvas={
        <PlaneCanvas ariaLabel="A catenary compared with a parabola" gridStep={1} xDomain={[-3, 3]} yDomain={[-0.5, 6]}>
          <FunctionCurve className="stroke-rim/40" f={para} width={1.5} />
          <FunctionCurve className="stroke-primary" f={cat} />
          <DraggablePoint color="fill-review" label="lowest point" onChange={() => undefined} r={5} x={0} y={a} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="parameter a" max={3} min={1} onChange={setA} step={0.25} value={a} />
          <Readout>
            <Stat text={`$y = a\\cosh\\dfrac{x}{a}$ with $a = ${fmt(a)}$`} />
            <Stat text={`Lowest point at $(0, a) = (0, ${fmt(a)})$.`} />
            <Stat text={"The faint parabola is only a near-bottom approximation."} />
          </Readout>
        </>
      }
    />
  );
}
