"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import { DraggablePoint, FunctionCurve, PlaneArc, PlaneCanvas, PlaneCircle, PlanePolyline, VectorArrow } from "@/components/widgets/shared/plane-canvas";
import { Readout, SimShell, Stat, ToggleRow, fmt } from "@/components/widgets/algebra-sims/sim-kit";
import { tangentPts, findRoots } from "./calc-utils";

// Bespoke simulators for chapter C6 (Inverse Functions).

export function C6SolvingInverseSim() {
  const f = (x: number) => 2 * x - 1;
  const [y, setY] = React.useState(1);
  const x = (y + 1) / 2;

  return (
    <SimShell
      hint="To run a function backwards, fix an output y and ask which input produced it. For f(x) = 2x − 1, reading off the height y and tracing back to the curve gives the unique x with f(x) = y. Solving f(x) = y for x is exactly what the inverse function does."
      canvas={
        <PlaneCanvas ariaLabel="Reading the function f(x) = 2x − 1 backwards from an output" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <FunctionCurve className="stroke-primary" f={f} />
          <PlanePolyline className="stroke-accent" points={[[-5, y], [5, y]]} width={2} />
          <PlanePolyline className="stroke-review" points={[[x, y], [x, 0]]} width={2} />
          <DraggablePoint color="fill-success" label="(x, y)" onChange={() => undefined} r={6} x={x} y={y} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="output y" max={5} min={-5} onChange={setY} step={0.5} value={y} />
          <Readout>
            <Stat text={`Solve $f(x) = y$: $\\;2x - 1 = ${fmt(y)}$`} />
            <Stat text={`$x = \\dfrac{y + 1}{2} = ${fmt(x)}$`} />
            <Stat text={"Running $f$ backwards (output → input) is the inverse function."} />
          </Readout>
        </>
      }
    />
  );
}

export function C6OneToOneSim() {
  const [mode, setMode] = React.useState<"fails" | "passes">("fails");
  const [h, setH] = React.useState(2);
  const f =
    mode === "fails"
      ? (x: number) => 0.4 * x * x
      : (x: number) => 0.12 * x * x * x + 0.3 * x;
  const roots = findRoots((x) => f(x) - h, -4, 4);
  const count = roots.length;
  const oneToOne = mode === "passes";

  return (
    <SimShell
      hint="A function is one-to-one when no two inputs share an output. The horizontal line test makes this visible: slide the line up and down and count where it cuts the curve. If any height meets the curve more than once, the function fails the test."
      canvas={
        <PlaneCanvas ariaLabel="The horizontal line test for one-to-one functions" gridStep={1} xDomain={[-4, 4]} yDomain={[-4, 4]}>
          <FunctionCurve className="stroke-primary" f={f} samples={320} />
          <PlanePolyline className="stroke-review" points={[[-4, h], [4, h]]} width={2} />
          {roots.map((r, index) => (
            <DraggablePoint color="fill-accent" key={index} onChange={() => undefined} r={6} x={r} y={h} />
          ))}
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setMode}
            options={[{ id: "fails", label: "Parabola 0.4x²" }, { id: "passes", label: "Monotone cubic" }]}
            value={mode}
          />
          <SliderField label="line height h" max={4} min={-4} onChange={setH} step={0.25} value={h} />
          <Readout>
            <Stat text={`The line $y = ${fmt(h)}$ meets the curve at $${count}$ point${count === 1 ? "" : "s"}.`} />
            <Stat text={"$f$ is one-to-one $\\iff$ every horizontal line meets the curve at most once."} />
            <Stat
              text={
                oneToOne
                  ? "Every height cuts the monotone cubic exactly once, so it is one-to-one — it passes the test."
                  : count > 1
                    ? "Two intersections: this height fails the test, so the parabola is not one-to-one."
                    : "Raise $h$ above $0$ and the parabola is cut twice, so it is not one-to-one — it fails the test."
              }
            />
          </Readout>
        </>
      }
    />
  );
}

export function C6InverseReflectionSim() {
  const f = (x: number) => (x * x * x) / 4;
  const finv = (x: number) => Math.cbrt(4 * x);
  const [a, setA] = React.useState(1.6);
  const fa = f(a);

  return (
    <SimShell
      hint="An inverse function undoes the original, so its graph is the mirror image of f across the line y = x. The point (a, f(a)) on f reflects to (f(a), a) on f⁻¹ — the x- and y-coordinates simply swap. Slide a and watch the two handles mirror each other across the faint diagonal."
      canvas={
        <PlaneCanvas ariaLabel="A function and its inverse reflected across y = x" gridStep={2} xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <PlanePolyline className="stroke-rim/40" points={[[-6, -6], [6, 6]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} samples={320} />
          <FunctionCurve className="stroke-accent" f={finv} samples={320} />
          <DraggablePoint color="fill-primary" label="(a, f(a))" onChange={() => undefined} r={6} x={a} y={fa} />
          <DraggablePoint color="fill-accent" label="(f(a), a)" onChange={() => undefined} r={6} x={fa} y={a} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="point a" max={2.8} min={-2.8} onChange={setA} step={0.2} value={a} />
          <Readout>
            <Stat text={`$f(x) = \\tfrac{1}{4}x^3,\\quad f^{-1}(x) = \\sqrt[3]{4x}$`} />
            <Stat text={`$(a,\\ f(a)) = (${fmt(a)},\\ ${fmt(fa)})$ reflects to $(${fmt(fa)},\\ ${fmt(a)})$`} />
            <Stat text={"The inverse swaps inputs and outputs, so the domain and range swap too."} />
          </Readout>
        </>
      }
    />
  );
}

export function C6InverseTheoremSim() {
  const f = (x: number) => (x * x * x) / 4;
  const finv = (x: number) => Math.cbrt(4 * x);
  const [a, setA] = React.useState(1.6);
  const b = f(a);
  const slope = 0.75 * a * a;
  const recip = 1 / slope;

  return (
    <SimShell
      hint="The graph of f⁻¹ is the mirror image of f across the line y = x. Reflecting swaps the rise and the run of any tangent line, so the inverse's tangent slope at b = f(a) is the reciprocal of f's tangent slope at a: (f⁻¹)′(b) = 1 / f′(a). Slide a and watch the two tangents stay reciprocal."
      canvas={
        <PlaneCanvas ariaLabel="A function, its inverse, and reciprocal tangent slopes" gridStep={2} xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <PlanePolyline className="stroke-rim/40" points={[[-6, -6], [6, 6]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} samples={320} />
          <FunctionCurve className="stroke-accent" f={finv} samples={320} />
          <PlanePolyline className="stroke-primary" points={tangentPts(f, a, a - 2, a + 2)} width={2} />
          <PlanePolyline className="stroke-accent" points={tangentPts(finv, b, b - 2, b + 2)} width={2} />
          <DraggablePoint color="fill-primary" label="(a, b)" onChange={() => undefined} r={6} x={a} y={b} />
          <DraggablePoint color="fill-accent" label="(b, a)" onChange={() => undefined} r={6} x={b} y={a} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="point a" max={2.8} min={0.6} onChange={setA} step={0.2} value={a} />
          <Readout>
            <Stat text={`$f(x) = \\tfrac{1}{4}x^3,\\quad b = f(a) = ${fmt(b)}$`} />
            <Stat text={`$f'(a) = \\tfrac{3}{4}a^2 = ${fmt(slope)}$`} />
            <Stat text={`$(f^{-1})'(b) = \\dfrac{1}{f'(a)} = ${fmt(recip)}$`} />
            <Stat text={`Product of slopes $= f'(a)\\cdot(f^{-1})'(b) = ${fmt(slope * recip)}$ — reflection across $y=x$ swaps rise and run.`} />
          </Readout>
        </>
      }
    />
  );
}

export function C6InverseTrigSim() {
  const [mode, setMode] = React.useState<"arcsin" | "arccos" | "arctan">("arcsin");
  const [v, setV] = React.useState(0.5);

  const isTan = mode === "arctan";
  const vMin = isTan ? -4 : -1;
  const vMax = isTan ? 4 : 1;
  const vStep = isTan ? 0.25 : 0.1;
  // Keep v inside the valid range for the current mode (e.g. after switching).
  const vSafe = Math.min(vMax, Math.max(vMin, v));

  const theta =
    mode === "arcsin"
      ? Math.asin(vSafe)
      : mode === "arccos"
        ? Math.acos(vSafe)
        : Math.atan(vSafe);
  const deg = (theta * 180) / Math.PI;
  const tipX = Math.cos(theta);
  const tipY = Math.sin(theta);

  // The principal range as an arc on the unit circle, so the "highlighted
  // range" the hint promises is actually visible.
  const [arcFrom, arcTo] = mode === "arccos" ? [0, Math.PI] : [-Math.PI / 2, Math.PI / 2];

  const fnLabel = mode === "arcsin" ? "\\arcsin" : mode === "arccos" ? "\\arccos" : "\\arctan";
  const domainText = isTan ? "(-\\infty,\\ \\infty)" : "[-1,\\ 1]";
  const rangeText =
    mode === "arccos"
      ? "[0,\\ \\pi]"
      : isTan
        ? "\\left(-\\tfrac{\\pi}{2},\\ \\tfrac{\\pi}{2}\\right)"
        : "\\left[-\\tfrac{\\pi}{2},\\ \\tfrac{\\pi}{2}\\right]";

  return (
    <SimShell
      hint="Each inverse trig function returns the one angle in its restricted range whose sine, cosine, or tangent equals v. Move the slider: the arrow sweeps the unit circle, but it can only land inside the highlighted principal range — that is what makes the inverse a genuine function."
      canvas={
        <PlaneCanvas
          ariaLabel="Inverse trigonometric angle on the unit circle"
          gridStep={0.5}
          xDomain={[-1.7, 1.7]}
          yDomain={[-1.7, 1.7]}
        >
          <PlaneCircle className="fill-none stroke-accent/50" r={1} width={1.5} />
          <PlaneArc className="fill-none stroke-success/70" from={arcFrom} r={1} to={arcTo} width={5} />
          <VectorArrow className="stroke-primary text-primary" headX={tipX} headY={tipY} width={2.5} />
          <DraggablePoint color="fill-review" onChange={() => undefined} r={5} x={tipX} y={tipY} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setMode}
            options={[
              { id: "arcsin", label: "arcsin" },
              { id: "arccos", label: "arccos" },
              { id: "arctan", label: "arctan" }
            ]}
            value={mode}
          />
          <SliderField label="value v" max={vMax} min={vMin} onChange={setV} step={vStep} value={vSafe} />
          <Readout>
            <Stat text={`$\\theta = ${fnLabel}(${fmt(vSafe)})$`} />
            <Stat text={`$\\theta = ${fmt(theta)}\\ \\text{rad} = ${fmt(deg)}^\\circ$`} />
            <Stat text={`Domain $v \\in ${domainText}$, principal range $\\theta \\in ${rangeText}$`} />
          </Readout>
        </>
      }
    />
  );
}
