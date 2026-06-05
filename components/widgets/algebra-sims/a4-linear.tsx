"use client";

import * as React from "react";
import { SliderField } from "@/components/widgets/shared";
import {
  DraggablePoint,
  PlaneCanvas,
  PlanePolyline,
  VectorArrow
} from "@/components/widgets/shared/plane-canvas";
import { MatrixGrid, Readout, SimShell, Stat, ToggleRow, fmt } from "./sim-kit";

// Bespoke simulators for chapter A4 (Linear Equations and Matrices).

type Row = number[];

/** Two points spanning the view for the line ax + by = c. */
function lineEndpoints(a: number, b: number, c: number, span = 9): Array<[number, number]> {
  if (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9) {
    return [[0, 0], [0, 0]];
  }
  let px: number;
  let py: number;
  if (Math.abs(b) >= Math.abs(a)) {
    px = 0;
    py = c / b;
  } else {
    px = c / a;
    py = 0;
  }
  const dx = -b;
  const dy = a;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  return [
    [px - span * ux, py - span * uy],
    [px + span * ux, py + span * uy]
  ];
}

/* ================================================================== */
/* A4.1 — A linear system as two lines                                */
/* ================================================================== */
export function A4TwoLineSystemSim() {
  const [s, setS] = React.useState({ a1: 1, b1: 1, c1: 2, a2: 1, b2: -1, c2: 0 });
  const det = s.a1 * s.b2 - s.a2 * s.b1;
  const unique = Math.abs(det) > 1e-9;
  const ix = unique ? (s.c1 * s.b2 - s.c2 * s.b1) / det : 0;
  const iy = unique ? (s.a1 * s.c2 - s.a2 * s.c1) / det : 0;
  // Dependent check for the singular case.
  const sameLine =
    !unique &&
    Math.abs(s.a1 * s.c2 - s.a2 * s.c1) < 1e-9 &&
    Math.abs(s.b1 * s.c2 - s.b2 * s.c1) < 1e-9;

  return (
    <SimShell
      hint="Each equation is a line. Tune the coefficients: where the lines cross is the unique solution. Make them parallel for no solution, or identical for infinitely many."
      canvas={
        <PlaneCanvas ariaLabel="A 2x2 linear system as two lines" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <PlanePolyline className="stroke-primary" points={lineEndpoints(s.a1, s.b1, s.c1)} width={2.5} />
          <PlanePolyline className="stroke-accent" points={lineEndpoints(s.a2, s.b2, s.c2)} width={2.5} />
          {unique ? (
            <DraggablePoint color="fill-success" label="solution" onChange={() => undefined} x={ix} y={iy} />
          ) : null}
        </PlaneCanvas>
      }
      controls={
        <>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <SliderField label="a₁" max={3} min={-3} onChange={(v) => setS((p) => ({ ...p, a1: v }))} step={1} value={s.a1} />
            <SliderField label="b₁" max={3} min={-3} onChange={(v) => setS((p) => ({ ...p, b1: v }))} step={1} value={s.b1} />
            <SliderField label="c₁" max={5} min={-5} onChange={(v) => setS((p) => ({ ...p, c1: v }))} step={1} value={s.c1} />
            <SliderField label="a₂" max={3} min={-3} onChange={(v) => setS((p) => ({ ...p, a2: v }))} step={1} value={s.a2} />
            <SliderField label="b₂" max={3} min={-3} onChange={(v) => setS((p) => ({ ...p, b2: v }))} step={1} value={s.b2} />
            <SliderField label="c₂" max={5} min={-5} onChange={(v) => setS((p) => ({ ...p, c2: v }))} step={1} value={s.c2} />
          </div>
          <Readout>
            <Stat text={`$${fmt(s.a1)}x + ${fmt(s.b1)}y = ${fmt(s.c1)}$`} />
            <Stat text={`$${fmt(s.a2)}x + ${fmt(s.b2)}y = ${fmt(s.c2)}$`} />
            <Stat
              text={
                unique
                  ? `Unique solution $(${fmt(ix)},\\ ${fmt(iy)})$`
                  : sameLine
                    ? "Same line — infinitely many solutions."
                    : "Parallel lines — no solution."
              }
            />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.2 — Systems and matrix notation                                 */
/* ================================================================== */
export function A4MatrixNotationSim() {
  const [s, setS] = React.useState({ a: 2, b: 1, c: 5, d: 1, e: -1, f: 1 });
  return (
    <SimShell
      hint="A linear system packs into matrix–vector form Ax = b: the coefficients become the matrix A, the unknowns the vector x, and the right-hand sides the vector b."
      canvas={<MatrixGrid augmented rows={[[s.a, s.b, s.c], [s.d, s.e, s.f]]} highlight={(_, c) => c === 2} />}
      controls={
        <>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <SliderField label="a" max={4} min={-4} onChange={(v) => setS((p) => ({ ...p, a: v }))} step={1} value={s.a} />
            <SliderField label="b" max={4} min={-4} onChange={(v) => setS((p) => ({ ...p, b: v }))} step={1} value={s.b} />
            <SliderField label="c" max={6} min={-6} onChange={(v) => setS((p) => ({ ...p, c: v }))} step={1} value={s.c} />
            <SliderField label="d" max={4} min={-4} onChange={(v) => setS((p) => ({ ...p, d: v }))} step={1} value={s.d} />
            <SliderField label="e" max={4} min={-4} onChange={(v) => setS((p) => ({ ...p, e: v }))} step={1} value={s.e} />
            <SliderField label="f" max={6} min={-6} onChange={(v) => setS((p) => ({ ...p, f: v }))} step={1} value={s.f} />
          </div>
          <Readout>
            <Stat text={`$${fmt(s.a)}x + ${fmt(s.b)}y = ${fmt(s.c)}$`} />
            <Stat text={`$${fmt(s.d)}x + ${fmt(s.e)}y = ${fmt(s.f)}$`} />
            <Stat text={`$A\\mathbf{x} = \\mathbf{b}$, with the last column $\\mathbf{b}$.`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.3 — Elementary row operations                                   */
/* ================================================================== */
const A43_START: Row[] = [
  [1, 2, 1, 8],
  [2, 1, -1, 3],
  [1, -1, 2, 5]
];

export function A4RowOpsSim() {
  const [rows, setRows] = React.useState<Row[]>(A43_START.map((r) => [...r]));
  const [last, setLast] = React.useState("Apply an operation to simplify the matrix.");

  const op = (label: string, fn: (m: Row[]) => Row[]) => () => {
    setRows((m) => fn(m.map((r) => [...r])));
    setLast(label);
  };

  return (
    <SimShell
      hint="The three elementary row operations — swap two rows, scale a row, or add a multiple of one row to another — change the matrix but never the solution set."
      canvas={<MatrixGrid augmented rows={rows} />}
      controls={
        <>
          <button className="btn-tactile w-full rounded-lg border-2 border-rim bg-surface px-3 py-2 text-sm font-bold" onClick={op("Swapped R1 and R2", (m) => [m[1]!, m[0]!, m[2]!])} type="button">
            Swap R₁ ↔ R₂
          </button>
          <button className="btn-tactile w-full rounded-lg border-2 border-rim bg-surface px-3 py-2 text-sm font-bold" onClick={op("R2 → R2 − 2R1", (m) => { m[1] = m[1]!.map((v, i) => v - 2 * m[0]![i]!); return m; })} type="button">
            R₂ → R₂ − 2R₁
          </button>
          <button className="btn-tactile w-full rounded-lg border-2 border-rim bg-surface px-3 py-2 text-sm font-bold" onClick={op("R3 → R3 − R1", (m) => { m[2] = m[2]!.map((v, i) => v - m[0]![i]!); return m; })} type="button">
            R₃ → R₃ − R₁
          </button>
          <button className="btn-tactile w-full rounded-lg border-2 border-rim bg-surface px-3 py-2 text-sm font-bold" onClick={op("R1 → −R1 (scaled by −1)", (m) => { m[0] = m[0]!.map((v) => v * -1); return m; })} type="button">
            R₁ → −R₁ (scale)
          </button>
          <button className="btn-tactile w-full rounded-lg border-2 border-rim bg-rim px-3 py-2 text-sm font-bold text-white" onClick={() => { setRows(A43_START.map((r) => [...r])); setLast("Reset to the original matrix."); }} type="button">
            Reset
          </button>
          <Readout>
            <Stat text={last} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.4 — Solving systems: Gaussian elimination, step by step         */
/* ================================================================== */
const A44_STEPS: Array<{ matrix: Row[]; op: string }> = [
  { matrix: [[1, 1, 1, 6], [2, 1, -1, 1], [1, -1, 2, 5]], op: "Start: the augmented matrix." },
  { matrix: [[1, 1, 1, 6], [0, -1, -3, -11], [1, -1, 2, 5]], op: "R₂ → R₂ − 2R₁ (clear the first column)." },
  { matrix: [[1, 1, 1, 6], [0, -1, -3, -11], [0, -2, 1, -1]], op: "R₃ → R₃ − R₁." },
  { matrix: [[1, 1, 1, 6], [0, 1, 3, 11], [0, -2, 1, -1]], op: "R₂ → −R₂ (make the pivot 1)." },
  { matrix: [[1, 1, 1, 6], [0, 1, 3, 11], [0, 0, 7, 21]], op: "R₃ → R₃ + 2R₂." },
  { matrix: [[1, 1, 1, 6], [0, 1, 3, 11], [0, 0, 1, 3]], op: "R₃ → R₃ ÷ 7. Row-echelon form reached." },
  { matrix: [[1, 1, 1, 6], [0, 1, 0, 2], [0, 0, 1, 3]], op: "R₂ → R₂ − 3R₃ (back-substitute)." },
  { matrix: [[1, 1, 0, 3], [0, 1, 0, 2], [0, 0, 1, 3]], op: "R₁ → R₁ − R₃." },
  { matrix: [[1, 0, 0, 1], [0, 1, 0, 2], [0, 0, 1, 3]], op: "R₁ → R₁ − R₂. Reduced form: x=1, y=2, z=3." }
];

export function A4GaussianSim() {
  const [step, setStep] = React.useState(0);
  const current = A44_STEPS[step]!;
  const pivot = step >= 8;

  return (
    <SimShell
      hint="Gaussian elimination clears the matrix one pivot at a time down to row-echelon form, then back-substitutes to the reduced form that reads off the solution directly."
      canvas={<MatrixGrid augmented highlight={(r, c) => pivot && r === c} rows={current.matrix} />}
      controls={
        <>
          <div className="flex gap-2">
            <button className="btn-tactile flex-1 rounded-lg border-2 border-rim bg-surface px-3 py-2 text-sm font-bold" disabled={step === 0} onClick={() => setStep((v) => Math.max(0, v - 1))} type="button">
              Back
            </button>
            <button className="btn-tactile flex-1 rounded-lg border-2 border-rim bg-primary px-3 py-2 text-sm font-bold text-white" disabled={step === A44_STEPS.length - 1} onClick={() => setStep((v) => Math.min(A44_STEPS.length - 1, v + 1))} type="button">
              Next step
            </button>
          </div>
          <Readout>
            <Stat text={`Step ${step} of ${A44_STEPS.length - 1}`} />
            <Stat text={current.op} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.5 — Solubility from row-echelon form                            */
/* ================================================================== */
const A45_CASES = {
  unique: { rows: [[1, 0, 0, 2], [0, 1, 0, -1], [0, 0, 1, 4]], note: "A pivot in every variable column → exactly one solution." },
  none: { rows: [[1, 0, 1, 2], [0, 1, 1, 3], [0, 0, 0, 5]], note: "A row 0 0 0 | 5 says 0 = 5, impossible → no solution." },
  infinite: { rows: [[1, 0, 1, 2], [0, 1, 1, 3], [0, 0, 0, 0]], note: "A column with no pivot is a free variable → infinitely many solutions." }
} as const;

export function A4SolubilitySim() {
  const [mode, setMode] = React.useState<keyof typeof A45_CASES>("unique");
  const c = A45_CASES[mode];
  return (
    <SimShell
      hint="Row-echelon form reveals the solution count at a glance: a pivot in every column means a unique answer, a 0 = nonzero row means none, and a free column means infinitely many."
      canvas={<MatrixGrid augmented highlight={(r) => mode === "none" && r === 2} rows={c.rows.map((r) => [...r])} />}
      controls={
        <>
          <ToggleRow
            onChange={setMode}
            options={[{ id: "unique", label: "Unique" }, { id: "none", label: "None" }, { id: "infinite", label: "Infinite" }]}
            value={mode}
          />
          <Readout>
            <Stat text={c.note} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.6 — General solution = particular + free parameter              */
/* ================================================================== */
export function A4GeneralSolutionSim() {
  // One equation in two unknowns: a x + b y = c. Its solutions form a line.
  const a = 1;
  const b = 2;
  const c = 4;
  const [t, setT] = React.useState(1);
  // Particular solution and direction of the null space (b, -a).
  // Use a particular solution near the centre of the view so the moving point
  // x(t) = xp + t·d stays on-canvas across the whole slider range.
  const xp: [number, number] = [0, c / b];
  const dir: [number, number] = [b, -a];
  const point: [number, number] = [xp[0] + t * dir[0], xp[1] + t * dir[1]];

  return (
    <SimShell
      hint="With a free variable, the solution set is a whole line: a fixed particular solution plus any multiple of the direction vector. Slide t to walk along every solution."
      canvas={
        <PlaneCanvas ariaLabel="The solution line of one equation in two unknowns" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <PlanePolyline className="stroke-primary" points={lineEndpoints(a, b, c)} width={2.5} />
          <VectorArrow className="stroke-accent text-accent" headX={xp[0] + dir[0]} headY={xp[1] + dir[1]} label="d" tailX={xp[0]} tailY={xp[1]} />
          <DraggablePoint color="fill-success" label="xₚ" onChange={() => undefined} x={xp[0]} y={xp[1]} />
          <DraggablePoint color="fill-review" label="x(t)" onChange={() => undefined} r={6} x={point[0]} y={point[1]} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="parameter t" max={2.5} min={-2.5} onChange={setT} step={0.25} value={t} />
          <Readout>
            <Stat text={`$${fmt(a)}x + ${fmt(b)}y = ${fmt(c)}$`} />
            <Stat text={`$\\mathbf{x} = (${fmt(xp[0])},\\ ${fmt(xp[1])}) + t(${fmt(dir[0])},\\ ${fmt(dir[1])})$`} />
            <Stat text={`At $t=${fmt(t)}$: $(${fmt(point[0])},\\ ${fmt(point[1])})$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.7 — Ax = b versus Ax = 0 (the structure theorem)                */
/* ================================================================== */
export function A4HomogeneousSim() {
  const a = 1;
  const b = 2;
  const [c, setC] = React.useState(4);
  return (
    <SimShell
      hint="The solutions of Ax = b are the solutions of Ax = 0 shifted by one particular solution — so the two lines are always parallel. Changing b slides the line without rotating it."
      canvas={
        <PlaneCanvas ariaLabel="Parallel solution lines of Ax = b and Ax = 0" xDomain={[-6, 6]} yDomain={[-6, 6]}>
          <PlanePolyline className="stroke-rim/50" points={lineEndpoints(a, b, 0)} width={2} />
          <PlanePolyline className="stroke-primary" points={lineEndpoints(a, b, c)} width={2.5} />
        </PlaneCanvas>
      }
      controls={
        <>
          <SliderField label="right-hand side b" max={5} min={-5} onChange={setC} step={1} value={c} />
          <Readout>
            <Stat text={`Homogeneous: $${fmt(a)}x + ${fmt(b)}y = 0$ (through origin)`} />
            <Stat text={`Inhomogeneous: $${fmt(a)}x + ${fmt(b)}y = ${fmt(c)}$`} />
            <Stat text={"General = particular + homogeneous; the lines stay parallel."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A4.8 — An application: a 2-ingredient mixture                      */
/* ================================================================== */
export function A4ApplicationSim() {
  // Food X: 3 protein, 1 carb per unit. Food Y: 1 protein, 2 carb per unit.
  const [P, setP] = React.useState(7);
  const [C, setC] = React.useState(4);
  // Solve [3 1; 1 2] [x;y] = [P;C].
  const det = 3 * 2 - 1 * 1; // 5
  const x = (P * 2 - 1 * C) / det;
  const y = (3 * C - 1 * P) / det;
  const feasible = x >= -1e-9 && y >= -1e-9;

  return (
    <SimShell
      hint="Real problems become linear systems. Mixing food X (3 protein, 1 carb) and food Y (1 protein, 2 carb) to hit a protein and carb target is exactly a 2×2 system — solved here in real time."
      canvas={
        <MatrixGrid augmented highlight={(_, col) => col === 2} rows={[[3, 1, P], [1, 2, C]]} />
      }
      controls={
        <>
          <SliderField label="protein target P" max={12} min={0} onChange={setP} step={1} value={P} />
          <SliderField label="carb target C" max={12} min={0} onChange={setC} step={1} value={C} />
          <Readout>
            <Stat text={`$3x + y = ${fmt(P)},\\quad x + 2y = ${fmt(C)}$`} />
            <Stat text={`Solution: $x = ${fmt(x)},\\ y = ${fmt(y)}$`} />
            <Stat text={feasible ? "Both amounts are ≥ 0 — a usable mix." : "A negative amount — this target is not achievable."} />
          </Readout>
        </>
      }
    />
  );
}
