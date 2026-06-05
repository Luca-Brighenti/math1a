"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import { DraggablePoint, FunctionCurve, PlaneCanvas, PlanePolyline } from "@/components/widgets/shared/plane-canvas";
import { Readout, SimShell, Stat, ToggleRow, fmt } from "@/components/widgets/algebra-sims/sim-kit";
import { dfdx, findRoots } from "./calc-utils";

// Bespoke simulators for chapter C7 (Curve Sketching).

export function C7CartesianSim() {
  const [a, setA] = React.useState(-1);
  const f = React.useCallback((x: number) => 0.1 * x * x * x + a * x, [a]);
  const intercepts = findRoots(f, -5, 5);
  const stationary = findRoots((x) => dfdx(f, x), -5, 5);
  const interceptList = intercepts.length > 0 ? intercepts.map((r) => fmt(r)).join(",\\ ") : "\\text{none}";
  const aAbs = fmt(Math.abs(a));
  const aTerm = a === 0 ? "" : `${a < 0 ? " - " : " + "}${aAbs === "1" ? "x" : `${aAbs}x`}`;

  return (
    <SimShell
      hint="To sketch a curve by hand you assemble a few landmarks: where it crosses the x-axis (intercepts), where it levels off (turning points), and how it behaves at the far ends. Slide a to reshape the cubic and watch the landmarks move."
      canvas={
        <PlaneCanvas ariaLabel="Cartesian curve sketching of a cubic with its intercepts and turning points" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <FunctionCurve className="stroke-primary" f={f} samples={320} />
          {intercepts.map((r, i) => (
            <DraggablePoint color="fill-success" key={`xint-${i}`} onChange={() => undefined} r={5} x={r} y={0} />
          ))}
          {stationary.map((s, i) => (
            <DraggablePoint color="fill-review" key={`stat-${i}`} onChange={() => undefined} r={5} x={s} y={f(s)} />
          ))}
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="coefficient a" max={1} min={-2} onChange={setA} step={0.5} value={a} />
          <Readout>
            <Stat text={`$f(x) = 0.1x^3${aTerm}$`} />
            <Stat text={`$x$-intercepts: $${interceptList}$`} />
            <Stat text={`Turning points: $${stationary.length}$`} />
            <Stat text={"A sketch combines the intercepts, turning points, and end behaviour."} />
          </Readout>
        </>
      }
    />
  );
}

export function C7ParametricSim() {
  const xt = (t: number) => 2 * Math.cos(t);
  const yt = (t: number) => 1.6 * Math.sin(2 * t);
  const [t, setT] = React.useState(0.8);

  const path = React.useMemo(() => {
    const pts: Array<[number, number]> = [];
    const N = 160;
    for (let i = 0; i <= N; i += 1) {
      const u = (2 * Math.PI * i) / N;
      pts.push([xt(u), yt(u)]);
    }
    return pts;
  }, []);

  const px = xt(t);
  const py = yt(t);

  return (
    <SimShell
      hint="A parametric curve is traced by a point whose position (x, y) is set by a time parameter t. Here x = 2cos t and y = 1.6 sin 2t draw a Lissajous figure. Slide t to move the tracing point along the path and watch the two oscillations combine."
      canvas={
        <PlaneCanvas ariaLabel="A Lissajous parametric curve with a moving tracing point" xDomain={[-3, 3]} yDomain={[-3, 3]}>
          <PlanePolyline className="stroke-primary" points={path} width={2.5} />
          <PlanePolyline className="stroke-rim/40" points={[[px, -3], [px, 3]]} width={1} />
          <PlanePolyline className="stroke-rim/40" points={[[-3, py], [3, py]]} width={1} />
          <DraggablePoint color="fill-review" label="(x,y)" onChange={() => undefined} r={6} x={px} y={py} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="time t" max={6.28} min={0} onChange={setT} step={0.05} value={t} />
          <Readout>
            <Stat text={`$x(t) = 2\\cos t,\\quad y(t) = 1.6\\sin 2t$`} />
            <Stat text={`At $t = ${fmt(t)}$: $x = ${fmt(px)}$`} />
            <Stat text={`At $t = ${fmt(t)}$: $y = ${fmt(py)}$`} />
          </Readout>
        </>
      }
    />
  );
}

export function C7PolarSim() {
  const MODES = {
    cardioid: { r: (t: number) => 1 + Math.cos(t), eq: "r(\\theta) = 1 + \\cos\\theta" },
    rose: { r: (t: number) => 2 * Math.cos(2 * t), eq: "r(\\theta) = 2\\cos(2\\theta)" },
    circle: { r: (t: number) => 2 * Math.sin(t), eq: "r(\\theta) = 2\\sin\\theta" }
  } as const;

  const [mode, setMode] = React.useState<keyof typeof MODES>("cardioid");
  const [theta, setTheta] = React.useState(0.8);
  const rOf = MODES[mode].r;

  const curve: Array<[number, number]> = [];
  for (let i = 0; i <= 220; i += 1) {
    const t = (2 * Math.PI * i) / 220;
    const r = rOf(t);
    curve.push([r * Math.cos(t), r * Math.sin(t)]);
  }

  const rNow = rOf(theta);
  const px = rNow * Math.cos(theta);
  const py = rNow * Math.sin(theta);

  return (
    <SimShell
      hint="A polar curve plots the radius r as a function of the angle θ. For each θ the point sits distance r from the origin along that direction; sweeping θ from 0 to 2π traces the whole curve. Slide θ to walk the moving point around it, and watch the radius arm stretch and shrink (a negative r simply points the opposite way)."
      canvas={
        <PlaneCanvas ariaLabel="A polar curve with a moving radius arm" gridStep={1} xDomain={[-2.8, 2.8]} yDomain={[-2.8, 2.8]}>
          <PlanePolyline className="stroke-primary" points={curve} width={2.5} />
          <PlanePolyline className="stroke-rim/40" points={[[0, 0], [px, py]]} width={1.5} />
          <DraggablePoint color="fill-review" label="(r,θ)" onChange={() => undefined} r={6} x={px} y={py} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setMode}
            options={[{ id: "cardioid", label: "Cardioid" }, { id: "rose", label: "Rose" }, { id: "circle", label: "Circle" }]}
            value={mode}
          />
          <SliderField label="angle θ" max={6.28} min={0} onChange={setTheta} step={0.05} value={theta} />
          <Readout>
            <Stat text={`Polar equation: $${MODES[mode].eq}$`} />
            <Stat text={`$\\theta = ${fmt(theta)}$ rad`} />
            <Stat text={`$r = ${fmt(rNow)}$`} />
          </Readout>
        </>
      }
    />
  );
}
