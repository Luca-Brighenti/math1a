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
import { Readout, SimShell, Stat, ToggleRow, fmt, signed, snap } from "@/components/widgets/algebra-sims/sim-kit";
import { cn } from "@/lib/utils";

// Bespoke simulators for chapter C1 (Sets, Inequalities and Functions).

/** Render "x - r" with the correct sign, e.g. r = -2 → "x + 2". */
const xMinus = (r: number) => (r >= 0 ? `x - ${fmt(r)}` : `x + ${fmt(-r)}`);

/* ================================================================== */
/* C1.1 — Sets of numbers: intervals on the number line               */
/* ================================================================== */
export function C1IntervalSim() {
  const [a, setA] = React.useState(-2);
  const [b, setB] = React.useState(3);
  const [openA, setOpenA] = React.useState(false);
  const [openB, setOpenB] = React.useState(true);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const px = (x: number) => 24 + ((x + 6) / 12) * 312;
  // Pair each bracket with the endpoint it actually sits on, so swapping the
  // sliders (a > b) keeps each open/closed status on the correct side.
  const aIsLeft = a <= b;
  const leftOpen = aIsLeft ? openA : openB;
  const rightOpen = aIsLeft ? openB : openA;
  const leftBracket = leftOpen ? "(" : "[";
  const rightBracket = rightOpen ? ")" : "]";
  const rel1 = leftOpen ? "<" : "\\le";
  const rel2 = rightOpen ? "<" : "\\le";

  return (
    <SimShell
      hint="An interval is a connected piece of the number line. Round brackets exclude an endpoint (a strict <), square brackets include it (≤). Drag the endpoints and toggle each bracket."
      canvas={
        <svg aria-label="An interval on the number line" className="block h-auto w-full" role="img" viewBox="0 0 360 120">
          <rect className="fill-white" height={120} width={360} x={0} y={0} />
          <line className="stroke-rim/50" x1={12} x2={348} y1={70} y2={70} />
          {Array.from({ length: 13 }, (_, i) => i - 6).map((v) => (
            <g key={v}>
              <line className="stroke-rim/30" x1={px(v)} x2={px(v)} y1={66} y2={74} />
              <text className="fill-ink-muted font-mono text-[9px]" textAnchor="middle" x={px(v)} y={88}>
                {v}
              </text>
            </g>
          ))}
          <line className="stroke-primary" strokeWidth={5} x1={px(lo)} x2={px(hi)} y1={70} y2={70} />
          <circle className={cn("stroke-primary", leftOpen ? "fill-white" : "fill-primary")} cx={px(lo)} cy={70} r={6} strokeWidth={2.5} />
          <circle className={cn("stroke-primary", rightOpen ? "fill-white" : "fill-primary")} cx={px(hi)} cy={70} r={6} strokeWidth={2.5} />
        </svg>
      }
      controls={
        <>
          <SliderField label="left endpoint" max={5} min={-6} onChange={(v) => setA(v)} step={1} value={a} />
          <SliderField label="right endpoint" max={6} min={-5} onChange={(v) => setB(v)} step={1} value={b} />
          <div className="flex gap-2">
            <button className={cn("btn-tactile flex-1 rounded-lg border-2 border-rim px-2 py-2 text-sm font-bold", openA ? "bg-surface" : "bg-primary text-white")} onClick={() => setOpenA((v) => !v)} type="button">
              left {openA ? "open (" : "closed ["}
            </button>
            <button className={cn("btn-tactile flex-1 rounded-lg border-2 border-rim px-2 py-2 text-sm font-bold", openB ? "bg-surface" : "bg-primary text-white")} onClick={() => setOpenB((v) => !v)} type="button">
              right {openB ? "open )" : "closed ]"}
            </button>
          </div>
          <Readout>
            <Stat text={`Interval: $${leftBracket}${fmt(lo)},\\ ${fmt(hi)}${rightBracket}$`} />
            <Stat text={`Set-builder: $\\{\\,x : ${fmt(lo)} ${rel1} x ${rel2} ${fmt(hi)}\\,\\}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.2 — Solving inequalities with a sign chart                      */
/* ================================================================== */
export function C1InequalitySim() {
  const [r1, setR1] = React.useState(-2);
  const [r2, setR2] = React.useState(2);
  const [mode, setMode] = React.useState<"gt" | "lt">("gt");
  const lo = Math.min(r1, r2);
  const hi = Math.max(r1, r2);
  const f = (x: number) => 0.6 * (x - r1) * (x - r2);
  const yD: [number, number] = [-6, 6];
  // (x-r1)(x-r2) > 0  ⇒  x<lo or x>hi ;  < 0  ⇒  lo<x<hi.
  const bands: Array<[number, number]> =
    mode === "gt"
      ? [[-6, lo], [hi, 6]]
      : [[lo, hi]];

  return (
    <SimShell
      hint="A product (x−r₁)(x−r₂) only changes sign at its roots. Drag the roots and pick the inequality: the shaded bands are exactly where the parabola is on the chosen side of the axis."
      canvas={
        <PlaneCanvas ariaLabel="Solving a quadratic inequality" xDomain={[-6, 6]} yDomain={yD}>
          {bands.map(([x1, x2], i) => (
            <PlanePolygon className="fill-success/20 stroke-none" key={i} points={[[x1, yD[0]], [x2, yD[0]], [x2, yD[1]], [x1, yD[1]]]} width={0} />
          ))}
          <FunctionCurve className="stroke-primary" f={f} />
          <DraggablePoint color="fill-review" label="r₁" clamp={(x) => ({ x: snap(x), y: 0 })} onChange={(x) => setR1(snap(x))} x={r1} y={0} />
          <DraggablePoint color="fill-review" label="r₂" clamp={(x) => ({ x: snap(x), y: 0 })} onChange={(x) => setR2(snap(x))} x={r2} y={0} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setMode} options={[{ id: "gt", label: "f(x) > 0" }, { id: "lt", label: "f(x) < 0" }]} value={mode} />
          <Readout>
            <Stat text={`$(${xMinus(r1)})(${xMinus(r2)}) ${mode === "gt" ? ">" : "<"} 0$`} />
            <Stat
              text={
                mode === "gt"
                  ? `Solution: $(-\\infty, ${fmt(lo)}) \\cup (${fmt(hi)}, \\infty)$`
                  : `Solution: $(${fmt(lo)},\\ ${fmt(hi)})$`
              }
            />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.3 — Absolute values: |x − a| < b                                */
/* ================================================================== */
export function C1AbsoluteValueSim() {
  const [a, setA] = React.useState(1);
  const [b, setB] = React.useState(3);
  const yD: [number, number] = [-1, 7];

  return (
    <SimShell
      hint="|x − a| is the distance from x to a. The inequality |x − a| < b asks for every point within b of a — the band from a − b to a + b, where the V-graph dips below the line y = b."
      canvas={
        <PlaneCanvas ariaLabel="Solving an absolute-value inequality" gridStep={2} xDomain={[-6, 6]} yDomain={yD}>
          <PlanePolygon className="fill-success/20 stroke-none" points={[[a - b, yD[0]], [a + b, yD[0]], [a + b, yD[1]], [a - b, yD[1]]]} width={0} />
          <PlanePolyline className="stroke-accent" points={[[-6, b], [6, b]]} width={2} />
          <FunctionCurve className="stroke-primary" f={(x) => Math.abs(x - a)} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="centre a" max={4} min={-4} onChange={setA} step={1} value={a} />
          <SliderField label="radius b" max={5} min={1} onChange={setB} step={1} value={b} />
          <Readout>
            <Stat text={`$|x - ${fmt(a)}| < ${fmt(b)}$`} />
            <Stat text={`$\\iff -${fmt(b)} < x - ${fmt(a)} < ${fmt(b)}$`} />
            <Stat text={`Solution: $(${fmt(a - b)},\\ ${fmt(a + b)})$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.4 — Functions and the vertical line test                        */
/* ================================================================== */
export function C1FunctionTestSim() {
  const [mode, setMode] = React.useState<"function" | "relation">("function");
  const [c, setC] = React.useState(1.5);
  // function: y = 0.4x^2 ; relation x = 0.4y^2 (two branches).
  const y1 = mode === "function" ? 0.4 * c * c : c >= 0 ? Math.sqrt(c / 0.4) : Number.NaN;
  const hits = mode === "function" ? 1 : c > 0 ? 2 : c === 0 ? 1 : 0;

  return (
    <SimShell
      hint="A graph is a function only if every vertical line meets it at most once. Drag the vertical line: the upright parabola always passes, but the sideways one fails wherever the line hits two points."
      canvas={
        <PlaneCanvas ariaLabel="The vertical line test" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          {mode === "function" ? (
            <FunctionCurve className="stroke-primary" f={(x) => 0.4 * x * x} />
          ) : (
            <>
              <FunctionCurve className="stroke-primary" f={(x) => (x >= 0 ? Math.sqrt(x / 0.4) : Number.NaN)} />
              <FunctionCurve className="stroke-primary" f={(x) => (x >= 0 ? -Math.sqrt(x / 0.4) : Number.NaN)} />
            </>
          )}
          <PlanePolyline className="stroke-review" points={[[c, -6], [c, 6]]} width={2} />
          {Number.isFinite(y1) ? <DraggablePoint color="fill-success" onChange={() => undefined} r={5} x={c} y={y1} /> : null}
          {mode === "relation" && c > 0 ? <DraggablePoint color="fill-success" onChange={() => undefined} r={5} x={c} y={-y1} /> : null}
          <DraggablePoint color="fill-review" label="x" clamp={(x) => ({ x: snap(x), y: 0 })} onChange={(x) => setC(snap(x))} x={c} y={0} />
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow onChange={setMode} options={[{ id: "function", label: "y = 0.4x²" }, { id: "relation", label: "x = 0.4y²" }]} value={mode} />
          <Readout>
            <Stat text={`Vertical line $x = ${fmt(c)}$ meets the graph ${hits} time${hits === 1 ? "" : "s"}.`} />
            <Stat text={mode === "function" ? "Every line meets it once — this is a function." : "Some lines meet it twice — not a function."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.5 — Polynomials and rational functions                          */
/* ================================================================== */
export function C1RationalSim() {
  const [z, setZ] = React.useState(1);
  const [p1, setP1] = React.useState(-2);
  const [p2, setP2] = React.useState(3);
  const f = (x: number) => (x - z) / ((x - p1) * (x - p2));

  return (
    <SimShell
      hint="A rational function is a ratio of polynomials. It is zero where the top is zero, and blows up to a vertical asymptote where the bottom is zero. Drag the zero and the two poles."
      canvas={
        <PlaneCanvas ariaLabel="A rational function with vertical asymptotes" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <PlanePolyline className="stroke-review/60" points={[[p1, -6], [p1, 6]]} width={1.5} />
          <PlanePolyline className="stroke-review/60" points={[[p2, -6], [p2, 6]]} width={1.5} />
          <FunctionCurve className="stroke-primary" f={f} samples={360} />
          <DraggablePoint color="fill-success" label="zero" clamp={(x) => ({ x: snap(x), y: 0 })} onChange={(x) => setZ(snap(x))} x={z} y={0} />
          <DraggablePoint color="fill-review" label="pole" clamp={(x) => ({ x: snap(x), y: 0 })} onChange={(x) => setP1(snap(x))} x={p1} y={0} />
          <DraggablePoint color="fill-review" label="pole" clamp={(x) => ({ x: snap(x), y: 0 })} onChange={(x) => setP2(snap(x))} x={p2} y={0} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$f(x) = \\dfrac{${xMinus(z)}}{(${xMinus(p1)})(${xMinus(p2)})}$`} />
          <Stat text={`Zero at $x = ${fmt(z)}$`} />
          <Stat text={`Asymptotes at $x = ${fmt(p1)}$ and $x = ${fmt(p2)}$`} />
        </Readout>
      }
    />
  );
}

/* ================================================================== */
/* C1.6 — Trigonometric functions (the general sinusoid)              */
/* ================================================================== */
export function C1TrigSim() {
  const [A, setA] = React.useState(2);
  const [B, setB] = React.useState(1);
  const [C, setC] = React.useState(0);
  const [D, setD] = React.useState(0);
  const period = (2 * Math.PI) / Math.abs(B || 1);

  return (
    <SimShell
      hint="Every sine wave is y = A sin(Bx + C) + D. A stretches it vertically (amplitude), B squeezes it horizontally (period 2π/|B|), C shifts it left/right (phase), D moves the midline up or down."
      canvas={
        <PlaneCanvas ariaLabel="A general sine wave" gridStep={2} xDomain={[-6.5, 6.5]} yDomain={[-5, 5]}>
          <FunctionCurve className="stroke-primary" f={(x) => A * Math.sin(B * x + C) + D} samples={360} />
          <PlanePolyline className="stroke-accent/50" points={[[-6.5, D], [6.5, D]]} width={1.5} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="amplitude A" max={4} min={-4} onChange={setA} step={0.5} value={A} />
          <SliderField label="frequency B" max={3} min={0.5} onChange={setB} step={0.5} value={B} />
          <SliderField label="phase C" max={3} min={-3} onChange={setC} step={0.5} value={C} />
          <SliderField label="shift D" max={3} min={-3} onChange={setD} step={0.5} value={D} />
          <Readout>
            <Stat text={`$y = ${fmt(A)}\\sin(${fmt(B)}x ${signed(C)}) ${signed(D)}$`} />
            <Stat text={`Amplitude $= ${fmt(Math.abs(A))}$, period $= ${fmt(period)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.7 — Elementary functions and their transformations             */
/* ================================================================== */
const C17_BASES = {
  square: { label: "x²", f: (x: number) => x * x, latex: "x^2" },
  sqrt: { label: "√x", f: (x: number) => (x >= 0 ? Math.sqrt(x) : Number.NaN), latex: "\\sqrt{x}" },
  recip: { label: "1/x", f: (x: number) => 1 / x, latex: "1/x" },
  exp: { label: "eˣ", f: (x: number) => Math.exp(x), latex: "e^{x}" },
  abs: { label: "|x|", f: (x: number) => Math.abs(x), latex: "|x|" }
} as const;

export function C1TransformSim() {
  const [base, setBase] = React.useState<keyof typeof C17_BASES>("square");
  const [a, setA] = React.useState(1);
  const [h, setH] = React.useState(0);
  const [k, setK] = React.useState(0);
  const fn = C17_BASES[base];
  const g = (x: number) => a * fn.f(x - h) + k;

  return (
    <SimShell
      hint="Complicated graphs are simple ones in disguise. Starting from a base function, a·f(x − h) + k stretches by a, shifts right by h, and lifts by k — the faint curve is the original."
      canvas={
        <PlaneCanvas ariaLabel="Transforming an elementary function" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <FunctionCurve className="stroke-rim/40" f={fn.f} width={1.5} />
          <FunctionCurve className="stroke-primary" f={g} />
        </PlaneCanvas>
      }
      controls={
        <>
          <div className="grid grid-cols-5 gap-1">
            {(Object.keys(C17_BASES) as Array<keyof typeof C17_BASES>).map((key) => (
              <button className={cn("btn-tactile rounded-md border-2 border-rim px-1 py-1.5 font-mono text-xs font-bold", key === base ? "bg-primary text-white" : "bg-surface")} key={key} onClick={() => setBase(key)} type="button">
                {C17_BASES[key].label}
              </button>
            ))}
          </div>
          <SliderField label="stretch a" max={3} min={-3} onChange={setA} step={0.5} value={a} />
          <SliderField label="shift right h" max={3} min={-3} onChange={setH} step={0.5} value={h} />
          <SliderField label="shift up k" max={3} min={-3} onChange={setK} step={0.5} value={k} />
          <Readout>
            <Stat text={`$g(x) = ${fmt(a)}\\,f(x ${signed(-h)}) ${signed(k)}$`} />
            <Stat text={`with $f(x) = ${fn.latex}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.8 — Implicitly defined functions (a conic)                      */
/* ================================================================== */
export function C1ImplicitSim() {
  const [a, setA] = React.useState(4);
  const [b, setB] = React.useState(2.5);
  const upper = (x: number) => (Math.abs(x) <= a ? b * Math.sqrt(1 - (x * x) / (a * a)) : Number.NaN);
  const lower = (x: number) => (Math.abs(x) <= a ? -b * Math.sqrt(1 - (x * x) / (a * a)) : Number.NaN);

  return (
    <SimShell
      hint="An equation in x and y can pin down a curve without writing y = f(x). The ellipse x²/a² + y²/b² = 1 gives two y-values for most x, so it is a relation, not a single function — but each half is."
      canvas={
        <PlaneCanvas ariaLabel="An implicitly defined ellipse" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <FunctionCurve className="stroke-primary" f={upper} samples={360} />
          <FunctionCurve className="stroke-accent" f={lower} samples={360} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="semi-axis a" max={5} min={1} onChange={setA} step={0.5} value={a} />
          <SliderField label="semi-axis b" max={5} min={1} onChange={setB} step={0.5} value={b} />
          <Readout>
            <Stat text={`$\\dfrac{x^2}{${fmt(a * a)}} + \\dfrac{y^2}{${fmt(b * b)}} = 1$`} />
            <Stat text={"Upper half (primary) and lower half (accent) are each a function."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* C1.9 — Continuous functions (a piecewise jump)                     */
/* ================================================================== */
export function C1ContinuitySim() {
  const [k, setK] = React.useState(0);
  const left = (x: number) => 0.5 * x + 2;
  const right = (x: number) => -0.5 * x + k;
  const leftLimit = left(0); // 2
  const rightValue = right(0); // k
  const jump = rightValue - leftLimit;
  const continuous = Math.abs(jump) < 1e-9;

  return (
    <SimShell
      hint="A function is continuous at a point when you can draw through it without lifting the pen: the left limit, the right limit, and the value all agree. Slide the right piece until the gap closes."
      canvas={
        <PlaneCanvas ariaLabel="Continuity of a piecewise function" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <FunctionCurve className="stroke-primary" f={left} xMax={0} />
          <FunctionCurve className="stroke-accent" f={right} xMin={0} />
          <DraggablePoint color="fill-primary" onChange={() => undefined} r={5} x={0} y={leftLimit} />
          <DraggablePoint color="fill-accent" onChange={() => undefined} r={5} x={0} y={rightValue} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="right piece intercept" max={5} min={-1} onChange={setK} step={0.5} value={k} />
          <Readout>
            <Stat text={`Left limit $= ${fmt(leftLimit)}$, right value $= ${fmt(rightValue)}$`} />
            <Stat text={`Jump $= ${fmt(jump)}$`} />
            <Stat text={continuous ? "Limits match the value — continuous here." : "Left and right disagree — a jump discontinuity."} />
          </Readout>
        </>
      }
    />
  );
}
