"use client";

import * as React from "react";
import {
  DraggablePoint,
  PlaneCanvas,
  PlanePolygon,
  VectorArrow
} from "@/components/widgets/shared/plane-canvas";
import { cn } from "@/lib/utils";
import { MatrixGrid, Readout, SimShell, Stat, ToggleRow, fmt, snap } from "./sim-kit";

// Bespoke simulators for chapter A5 (Matrices).

/** A compact grid of number inputs for editing a small matrix. */
function EditableMatrix({
  label,
  onChange,
  values
}: {
  label: string;
  onChange: (next: number[][]) => void;
  values: number[][];
}) {
  const cols = values[0]?.length ?? 0;
  return (
    <div className="space-y-1">
      <p className="font-mono text-xs font-bold text-ink-muted">{label}</p>
      <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 2.8rem)` }}>
        {values.map((row, r) =>
          row.map((v, c) => (
            <input
              aria-label={`${label} entry ${r + 1},${c + 1}`}
              className="w-full rounded-md border-2 border-rim bg-white px-1 py-1.5 text-center font-mono text-sm focus-visible:border-accent focus-visible:outline-none"
              key={`${r}-${c}`}
              max={9}
              min={-9}
              onChange={(event) => {
                const n = Number(event.target.value);
                if (!Number.isFinite(n)) return;
                const next = values.map((rr) => [...rr]);
                next[r]![c] = Math.max(-9, Math.min(9, n));
                onChange(next);
              }}
              type="number"
              value={v}
            />
          ))
        )}
      </div>
    </div>
  );
}

/* ================================================================== */
/* A5.1 — Matrix arithmetic: multiplication as row · column           */
/* ================================================================== */
export function A5MultiplySim() {
  const [A, setA] = React.useState<number[][]>([[1, 2], [3, 1]]);
  const [B, setB] = React.useState<number[][]>([[2, 0], [1, 2]]);
  const [sel, setSel] = React.useState<[number, number]>([0, 0]);
  const C = [0, 1].map((i) => [0, 1].map((j) => A[i]![0]! * B[0]![j]! + A[i]![1]! * B[1]![j]!));
  const [i, j] = sel;

  return (
    <SimShell
      hint="The product entry Cᵢⱼ is the dot product of row i of A with column j of B. Pick an entry to see exactly which row meets which column."
      canvas={<MatrixGrid highlight={(r, c) => r === i && c === j} rows={C} />}
      controls={
        <>
          <div className="flex gap-4">
            <EditableMatrix label="A" onChange={setA} values={A} />
            <EditableMatrix label="B" onChange={setB} values={B} />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[0, 1].map((r) =>
              [0, 1].map((c) => (
                <button
                  className={cn(
                    "btn-tactile rounded-md border-2 border-rim px-2 py-1.5 font-mono text-xs font-bold",
                    r === i && c === j ? "bg-accent text-rim" : "bg-surface text-foreground"
                  )}
                  key={`${r}-${c}`}
                  onClick={() => setSel([r, c])}
                  type="button"
                >
                  C{r + 1}
                  {c + 1}
                </button>
              ))
            )}
          </div>
          <Readout>
            <Stat text={`$C_{${i + 1}${j + 1}} = (${fmt(A[i]![0]!)})(${fmt(B[0]![j]!)}) + (${fmt(A[i]![1]!)})(${fmt(B[1]![j]!)})$`} />
            <Stat text={`$= ${fmt(C[i]![j]!)}$`} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A5.2 — Transpose: flip rows into columns                           */
/* ================================================================== */
function PlainMatrix({
  rows,
  highlight
}: {
  rows: number[][];
  highlight?: (r: number, c: number) => boolean;
}) {
  const cols = rows[0]?.length ?? 0;
  return (
    <div className="rounded-lg border-2 border-rim bg-surface-soft p-2">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 2.2rem)` }}>
        {rows.map((row, r) =>
          row.map((v, c) => (
            <span
              className={cn(
                "grid place-items-center rounded px-1 py-1 font-mono text-sm font-semibold",
                highlight?.(r, c) ? "bg-accent text-rim" : "bg-white text-foreground"
              )}
              key={`${r}-${c}`}
            >
              {fmt(v)}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

export function A5TransposeSim() {
  const [A, setA] = React.useState<number[][]>([[1, 2, 3], [4, 5, 6]]);
  const [sel, setSel] = React.useState<[number, number]>([0, 2]);
  const T = (A[0] ?? []).map((_, c) => A.map((row) => row[c]!));
  const [i, j] = sel;

  return (
    <SimShell
      hint="Transposing reflects a matrix across its main diagonal: row i becomes column i, so the entry aᵢⱼ moves to position (j, i)."
      canvas={
        <div className="flex h-full items-center justify-center gap-4 bg-white p-4">
          <div className="space-y-1 text-center">
            <p className="font-mono text-xs font-bold text-ink-muted">A (2×3)</p>
            <PlainMatrix highlight={(r, c) => r === i && c === j} rows={A} />
          </div>
          <span className="font-mono text-lg font-bold text-primary">→ Aᵀ</span>
          <div className="space-y-1 text-center">
            <p className="font-mono text-xs font-bold text-ink-muted">Aᵀ (3×2)</p>
            <PlainMatrix highlight={(r, c) => r === j && c === i} rows={T} />
          </div>
        </div>
      }
      controls={
        <>
          <EditableMatrix label="A" onChange={setA} values={A} />
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1].map((r) =>
              [0, 1, 2].map((c) => (
                <button
                  className={cn(
                    "btn-tactile rounded-md border-2 border-rim px-1 py-1.5 font-mono text-xs font-bold",
                    r === i && c === j ? "bg-accent text-rim" : "bg-surface text-foreground"
                  )}
                  key={`${r}-${c}`}
                  onClick={() => setSel([r, c])}
                  type="button"
                >
                  a{r + 1}
                  {c + 1}
                </button>
              ))
            )}
          </div>
          <Readout>
            <Stat text={`$a_{${i + 1}${j + 1}} = ${fmt(A[i]![j]!)}$ moves to $(\\mathbf{A}^{T})_{${j + 1}${i + 1}}$`} />
            <Stat text={"Rows become columns and columns become rows."} />
          </Readout>
        </>
      }
    />
  );
}

/* ================================================================== */
/* A5.3 — The inverse undoes the transformation                       */
/* ================================================================== */
const SQUARE: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [0, 1]];

export function A5InverseSim() {
  const [m, setM] = React.useState({ a: 1.5, b: 1, c: 0.5, d: 1.5 });
  const det = m.a * m.d - m.b * m.c;
  const invertible = Math.abs(det) > 1e-9;
  const inv = invertible
    ? { a: m.d / det, b: -m.b / det, c: -m.c / det, d: m.a / det }
    : null;
  const [stage, setStage] = React.useState<"apply" | "undo">("apply");

  const apply = (mat: { a: number; b: number; c: number; d: number }, p: [number, number]): [number, number] => [
    mat.a * p[0] + mat.b * p[1],
    mat.c * p[0] + mat.d * p[1]
  ];
  const image = SQUARE.map((p) => apply(m, p));
  const restored = inv ? image.map((p) => apply(inv, p)) : SQUARE;

  return (
    <SimShell
      hint="A matrix stretches the unit square into a parallelogram. Its inverse is the matrix that stretches it back — applying A then A⁻¹ returns every point to where it started. If the square collapses to a line (det = 0) there is no inverse."
      canvas={
        <PlaneCanvas ariaLabel="A matrix transformation and its inverse" xDomain={[-4, 4]} yDomain={[-4, 4]}>
          <PlanePolygon className="fill-rim/5 stroke-rim/40" points={SQUARE} width={1.5} />
          {stage === "apply" ? (
            <PlanePolygon className="fill-primary/20 stroke-primary" points={image} width={2.5} />
          ) : (
            <>
              <PlanePolygon className="fill-rim/10 stroke-rim/40" points={image} width={1.5} />
              <PlanePolygon className="fill-success/25 stroke-success" points={restored} width={2.5} />
            </>
          )}
        </PlaneCanvas>
      }
      controls={
        <>
          <ToggleRow
            onChange={setStage}
            options={[{ id: "apply", label: "Apply A" }, { id: "undo", label: "Undo with A⁻¹" }]}
            value={stage}
          />
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <SliderField2 label="a" onChange={(v) => setM((p) => ({ ...p, a: v }))} value={m.a} />
            <SliderField2 label="b" onChange={(v) => setM((p) => ({ ...p, b: v }))} value={m.b} />
            <SliderField2 label="c" onChange={(v) => setM((p) => ({ ...p, c: v }))} value={m.c} />
            <SliderField2 label="d" onChange={(v) => setM((p) => ({ ...p, d: v }))} value={m.d} />
          </div>
          <Readout>
            <Stat text={`$\\det A = ${fmt(det)}$`} />
            {inv ? (
              <Stat text={`$A^{-1} = \\frac{1}{${fmt(det)}}\\begin{pmatrix}${fmt(m.d)} & ${fmt(-m.b)}\\\\ ${fmt(-m.c)} & ${fmt(m.a)}\\end{pmatrix}$`} />
            ) : (
              <Stat text={"det = 0 — the matrix is singular and has no inverse."} />
            )}
          </Readout>
        </>
      }
    />
  );
}

// Local half-unit slider for the matrix entries.
function SliderField2({ label, onChange, value }: { label: string; onChange: (v: number) => void; value: number }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="flex items-center justify-between gap-2">
        <span className="font-mono font-bold">{label}</span>
        <span className="font-mono text-xs text-ink-muted">{value.toFixed(1)}</span>
      </span>
      <input
        aria-label={label}
        className="min-h-9 accent-primary"
        max={2.5}
        min={-2.5}
        onChange={(event) => onChange(Number(event.target.value))}
        step={0.5}
        type="range"
        value={value}
      />
    </label>
  );
}

/* ================================================================== */
/* A5.4 — The determinant as signed area                              */
/* ================================================================== */
export function A5DeterminantSim() {
  const [c1, setC1] = React.useState({ x: 2, y: 1 });
  const [c2, setC2] = React.useState({ x: -1, y: 2 });
  const det = c1.x * c2.y - c2.x * c1.y;
  const area = Math.abs(det);

  return (
    <SimShell
      hint="The columns of a 2×2 matrix span a parallelogram. Its signed area is the determinant ad − bc — positive when the columns keep their orientation, negative when dragging one past the other flips it."
      canvas={
        <PlaneCanvas ariaLabel="Determinant as the signed area of the column parallelogram" xDomain={[-5, 5]} yDomain={[-5, 5]}>
          <PlanePolygon className="fill-rim/5 stroke-rim/40" points={SQUARE} width={1.5} />
          <PlanePolygon
            className={det >= 0 ? "fill-success/20 stroke-success" : "fill-review/20 stroke-review"}
            points={[[0, 0], [c1.x, c1.y], [c1.x + c2.x, c1.y + c2.y], [c2.x, c2.y]]}
          />
          <VectorArrow className="stroke-primary text-primary" headX={c1.x} headY={c1.y} label="col₁" />
          <VectorArrow className="stroke-accent text-accent" headX={c2.x} headY={c2.y} label="col₂" />
          <DraggablePoint color="fill-primary" onChange={(x, y) => setC1({ x: snap(x, -5, 5), y: snap(y, -5, 5) })} x={c1.x} y={c1.y} />
          <DraggablePoint color="fill-accent" onChange={(x, y) => setC2({ x: snap(x, -5, 5), y: snap(y, -5, 5) })} x={c2.x} y={c2.y} />
        </PlaneCanvas>
      }
      controls={
        <Readout>
          <Stat text={`$A = \\begin{pmatrix}${fmt(c1.x)} & ${fmt(c2.x)}\\\\ ${fmt(c1.y)} & ${fmt(c2.y)}\\end{pmatrix}$`} />
          <Stat text={`$\\det A = (${fmt(c1.x)})(${fmt(c2.y)}) - (${fmt(c2.x)})(${fmt(c1.y)}) = ${fmt(det)}$`} />
          <Stat text={`Area $= ${fmt(area)}$. ${det >= 0 ? "Positive orientation." : "Flipped (negative) orientation."}`} />
        </Readout>
      }
    />
  );
}
