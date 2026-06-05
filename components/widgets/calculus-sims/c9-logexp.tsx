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
import { type Fn, dfdx, tangentPts } from "./calc-utils";

// Bespoke simulators for chapter C9 (Logarithmic and Exponential Functions).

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
/* C9.1 — Powers and logarithms (inverse operations)                  */
/* ================================================================== */
export function C9PowersLogsSim() {
  const [b, setB] = React.useState(2);
  const [x, setX] = React.useState(1.5);
  const exp: Fn = (t) => Math.pow(b, t);
  const logb: Fn = (t) => (t > 0 ? Math.log(t) / Math.log(b) : Number.NaN);
  const y = exp(x);

  return (
    <SimShell
      hint="A logarithm undoes a power: log_b(y) = x means exactly b^x = y. So the exponential b^x and the logarithm log_b are mirror images across the line y = x — reading one backwards gives the other."
      canvas={
        <PlaneCanvas ariaLabel="An exponential and its logarithm as inverse curves" xDomain={[-3, 5]} yDomain={[-3, 5]}>
          <PlanePolyline className="stroke-rim/40" points={[[-3, -3], [5, 5]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={exp} />
          <FunctionCurve className="stroke-accent" f={logb} />
          <DraggablePoint color="fill-primary" label="(x, bˣ)" onChange={() => undefined} r={6} x={x} y={y} />
          <DraggablePoint color="fill-accent" label="(bˣ, x)" onChange={() => undefined} r={6} x={y} y={x} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="base b" max={4} min={1.5} onChange={setB} step={0.5} value={b} />
          <SliderField label="exponent x" max={2.2} min={-2} onChange={setX} step={0.2} value={x} />
          <Readout>
            <Stat text={`$b^x = ${fmt(b)}^{${fmt(x)}} = ${fmt(y)}$`} />
            <Stat text={`$\\log_{${fmt(b)}}(${fmt(y)}) = ${fmt(x)}$`} />
            <Stat text={"$\\log_b(y) = x \\iff b^x = y$"} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C9.2 — The natural logarithm as an area                            */
/* ================================================================== */
export function C9NaturalLogSim() {
  const f: Fn = (t) => 1 / t;
  const [x, setX] = React.useState(3);
  const value = Math.log(x);
  const lo = Math.min(1, x);
  const hi = Math.max(1, x);

  return (
    <SimShell
      hint="The natural logarithm is built from area: ln x is the area under 1/t from 1 to x. For x > 1 you accumulate positive area, for x < 1 you sweep backwards so the area counts negative, and ln 1 = 0."
      canvas={
        <PlaneCanvas ariaLabel="The natural logarithm as the area under 1/t" xDomain={[0, 5.5]} yDomain={[-0.5, 4]}>
          <PlanePolygon className={x >= 1 ? "fill-success/25 stroke-none" : "fill-review/25 stroke-none"} points={areaUnder(f, lo, hi)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} samples={320} xMin={0.2} />
          <PlanePolyline className="stroke-rim/40" points={[[1, 0], [1, f(1)]]} width={1.5} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="x" max={5} min={0.3} onChange={setX} step={0.1} value={x} />
          <Readout>
            <Stat text={`$\\ln x = \\int_1^{x} \\dfrac{1}{t}\\,dt$`} />
            <Stat text={`$\\ln(${fmt(x)}) = ${fmt(value)}$ (the shaded area)`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C9.3 — The exponential function is its own derivative              */
/* ================================================================== */
export function C9ExponentialSim() {
  const f: Fn = (x) => Math.exp(x);
  const [a, setA] = React.useState(0.5);
  const height = f(a);
  const slope = dfdx(f, a);

  return (
    <SimShell
      hint="The exponential e^x is special: at every point its slope equals its height. The tangent's steepness is exactly the function value there — that is what it means for e^x to be its own derivative."
      canvas={
        <PlaneCanvas ariaLabel="The exponential function equals its own derivative" xDomain={[-3, 3]} yDomain={[-1, 8]}>
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-accent" points={tangentPts(f, a, a - 2, a + 2)} width={2} />
          <PlanePolyline className="stroke-rim/40" points={[[a, 0], [a, height]]} width={1.5} />
          <DraggablePoint color="fill-review" label="(a, eᵃ)" onChange={() => undefined} r={6} x={a} y={height} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="point a" max={1.8} min={-2} onChange={setA} step={0.2} value={a} />
          <Readout>
            <Stat text={`Height $f(a) = e^{${fmt(a)}} = ${fmt(height)}$`} />
            <Stat text={`Slope $f'(a) = e^{${fmt(a)}} = ${fmt(slope)}$`} />
            <Stat text={"The height and the slope are the same number."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C9.4 — Other bases (a^x = e^{x ln a})                              */
/* ================================================================== */
export function C9OtherBasesSim() {
  const [a, setA] = React.useState(2);
  const f: Fn = (x) => Math.pow(a, x);
  const lnA = Math.log(a);

  return (
    <SimShell
      hint="Every exponential is the natural one in disguise: a^x = e^(x ln a). The base only sets the growth rate ln a — positive (ln a > 0) makes it climb, negative (a < 1) makes it decay, and ln 1 = 0 makes it flat."
      canvas={
        <PlaneCanvas ariaLabel="Exponentials with different bases" xDomain={[-3, 3]} yDomain={[-1, 6]}>
          {[0.5, 2, 3].map((base) => (
            <FunctionCurve className="stroke-rim/30" f={(x) => Math.pow(base, x)} key={base} width={1.5} />
          ))}
          <FunctionCurve className="stroke-primary" f={f} />
          <DraggablePoint color="fill-review" onChange={() => undefined} r={5} x={1} y={f(1)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="base a" max={4} min={0.5} onChange={setA} step={0.25} value={a} />
          <Readout>
            <Stat text={`$a^x = e^{x\\ln a}$, with $\\ln(${fmt(a)}) = ${fmt(lnA)}$`} />
            <Stat text={lnA > 0.001 ? "ln a > 0, so the curve grows." : lnA < -0.001 ? "ln a < 0, so the curve decays." : "ln a = 0: flat."} />
            <Stat text={`Change of base: $\\log_a x = \\dfrac{\\ln x}{\\ln a}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C9.5 — Integration giving the logarithm (∫1/x = ln|x|)             */
/* ================================================================== */
export function C9IntegrationLnSim() {
  const f: Fn = (x) => 1 / x;
  const ln: Fn = (x) => Math.log(Math.abs(x));
  const [side, setSide] = React.useState<"positive" | "negative">("positive");
  const rightCurve: Array<[number, number]> = [];
  const leftCurve: Array<[number, number]> = [];
  for (let x = 0.2; x <= 5; x += 0.1) rightCurve.push([x, ln(x)]);
  for (let x = -0.2; x >= -5; x -= 0.1) leftCurve.push([x, ln(x)]);
  const b = side === "positive" ? 4 : -4;

  return (
    <SimShell
      hint="The antiderivative of 1/x is ln|x| + C. The absolute value matters: 1/x is defined for negative x too, and the area there is captured by ln of the magnitude. So the rule works on both sides of the origin."
      canvas={
        <PlaneCanvas ariaLabel="Integrating 1/x to the logarithm on both branches" xDomain={[-5, 5]} yDomain={[-3, 3]}>
          <PlanePolygon className="fill-accent/20 stroke-none" points={side === "positive" ? areaUnder(f, 1, b) : areaUnder(f, b, -1)} width={0} />
          <FunctionCurve className="stroke-primary" f={f} samples={200} xMin={0.18} />
          <FunctionCurve className="stroke-primary" f={f} samples={200} xMax={-0.18} />
          <PlanePolyline className="stroke-accent" points={rightCurve} width={2} />
          <PlanePolyline className="stroke-accent" points={leftCurve} width={2} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setSide} options={[{ id: "positive", label: "x > 0" }, { id: "negative", label: "x < 0" }]} value={side} />
          <Readout>
            <Stat text={"$\\displaystyle\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$"} />
            <Stat text={side === "positive" ? `$\\int_1^{4} \\tfrac{1}{x}\\,dx = \\ln 4 = ${fmt(Math.log(4))}$` : `$\\int_{-4}^{-1} \\tfrac{1}{x}\\,dx = -\\ln 4 = ${fmt(-Math.log(4))}$`} />
            <Stat text={"The $|x|$ lets the rule cover the negative branch too."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C9.6 — Logarithmic differentiation (y = x^x)                       */
/* ================================================================== */
export function C9LogDiffSim() {
  const f: Fn = (x) => Math.pow(x, x);
  const fp: Fn = (x) => Math.pow(x, x) * (Math.log(x) + 1);
  const minX = 1 / Math.E;
  const fCurve: Array<[number, number]> = [];
  const fpCurve: Array<[number, number]> = [];
  for (let x = 0.05; x <= 2.2; x += 0.02) {
    fCurve.push([x, f(x)]);
    fpCurve.push([x, fp(x)]);
  }

  return (
    <SimShell
      hint="To differentiate y = x^x you cannot use the power rule or the exponential rule alone. Take logs first: ln y = x ln x. Differentiating gives y′/y = ln x + 1, so y′ = x^x(ln x + 1) — zero at x = 1/e, the minimum."
      canvas={
        <PlaneCanvas ariaLabel="Logarithmic differentiation of x to the x" gridStep={1} xDomain={[-2, 4]} yDomain={[-1.5, 4.5]}>
          <PlanePolyline className="stroke-primary" points={fCurve} width={2.5} />
          <PlanePolyline className="stroke-accent" points={fpCurve} width={2} />
          <DraggablePoint color="fill-success" label="min" onChange={() => undefined} r={6} x={minX} y={f(minX)} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={"$\\ln y = x\\ln x \\implies \\dfrac{y'}{y} = \\ln x + 1$"} />
          <Stat text={"$y' = x^x(\\ln x + 1)$ (accent curve)"} />
          <Stat text={`Minimum where $\\ln x = -1$, i.e. $x = 1/e = ${fmt(minX)}$`} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C9.7 — Indeterminate powers (x^x as x → 0⁺)                        */
/* ================================================================== */
export function C9IndeterminateSim() {
  const f: Fn = (x) => Math.pow(x, x);
  const [x, setX] = React.useState(0.5);
  const xlnx = x * Math.log(x);
  const curve: Array<[number, number]> = [];
  for (let t = 0.01; t <= 1.6; t += 0.01) curve.push([t, f(t)]);

  return (
    <SimShell
      hint="x^x at x = 0 looks like the indeterminate form 0^0. Take logs: ln(x^x) = x ln x, and although ln x → −∞, the x in front wins, so x ln x → 0. Therefore x^x → e^0 = 1 as x approaches 0 from the right."
      canvas={
        <PlaneCanvas ariaLabel="The indeterminate power x to the x approaching 1" gridStep={0.5} xDomain={[-0.1, 1.7]} yDomain={[-0.1, 1.7]}>
          <PlanePolyline className="stroke-accent/60" points={[[-0.1, 1], [1.7, 1]]} width={1.5} />
          <PlanePolyline className="stroke-primary" points={curve} width={2.5} />
          <DraggablePoint color="fill-review" label="xˣ" onChange={() => undefined} r={6} x={x} y={f(x)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="x → 0⁺" max={1.5} min={0.02} onChange={setX} step={0.02} value={x} />
          <Readout>
            <Stat text={`$x^x = e^{x\\ln x}$, and $x\\ln x = ${fmt(xlnx)}$`} />
            <Stat text={`At $x = ${fmt(x)}$: $x^x = ${fmt(f(x))}$`} />
            <Stat text={"As $x\\to 0^+$, $x\\ln x \\to 0$, so $x^x \\to 1$."} />
          </Readout>
        </>
      }
    />
  );
}
