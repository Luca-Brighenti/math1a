"use client";

import * as React from "react";
import { MathText } from "@/components/math";
import { cn } from "@/lib/utils";

// Shared layout + formatting helpers for the bespoke lesson simulators, so
// every family renders with one consistent shell, readout, and number format.

export const DOMAIN: [number, number] = [-6, 6];

export function fmt(n: number) {
  const rounded = Math.round(n * 100) / 100;
  if (Object.is(rounded, -0)) {
    return "0";
  }
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

/** Clamp to the canvas domain and snap to a half-unit grid for clean readouts. */
export function snap(value: number, min = -6, max = 6) {
  return Math.max(min, Math.min(max, Math.round(value * 2) / 2));
}

/**
 * A signed term for readouts: returns "+ 3" or "- 3" so concatenating after an
 * existing expression never produces an ugly "+ -3" / "- -3".
 */
export function signed(n: number) {
  return n < 0 ? `- ${fmt(-n)}` : `+ ${fmt(n)}`;
}

/** A single block-level readout line; `as="div"` stops KaTeX runs concatenating. */
export function Stat({ text }: { text: string }) {
  return <MathText as="div" className="leading-6" text={text} />;
}

export function Readout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 rounded-xl border-2 border-rim bg-surface-soft p-4 font-mono text-sm shadow-hard-sm">
      {children}
    </div>
  );
}

export function ToggleRow<T extends string>({
  options,
  onChange,
  value
}: {
  options: ReadonlyArray<{ id: T; label: string }>;
  onChange: (id: T) => void;
  value: T;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          className={[
            "btn-tactile flex-1 rounded-lg border-2 border-rim px-3 py-2 text-sm font-bold",
            value === option.id ? "bg-primary text-white" : "bg-surface text-foreground"
          ].join(" ")}
          key={option.id}
          onClick={() => onChange(option.id)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Render a matrix (optionally augmented) as a bracketed grid. */
export function MatrixGrid({
  rows,
  augmented = false,
  highlight
}: {
  rows: number[][];
  augmented?: boolean;
  highlight?: (r: number, c: number) => boolean;
}) {
  const cols = rows[0]?.length ?? 0;
  return (
    <div className="flex h-full items-center justify-center bg-white p-4">
      <div className="rounded-lg border-2 border-rim bg-surface-soft px-3 py-3">
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(2.5rem, 1fr))` }}
        >
          {rows.map((row, r) =>
            row.map((value, c) => (
              <span
                className={cn(
                  "grid place-items-center rounded px-2 py-1.5 font-mono text-sm font-semibold",
                  augmented && c === cols - 1 && "border-l-2 border-rim/50",
                  highlight?.(r, c) ? "bg-accent text-rim" : "bg-white text-foreground"
                )}
                key={`${r}-${c}`}
              >
                {fmt(value)}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function SimShell({
  canvas,
  controls,
  hint
}: {
  canvas: React.ReactNode;
  controls: React.ReactNode;
  hint: string;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
        <div className="overflow-hidden rounded-2xl border-2 border-rim shadow-hard-sm">
          {canvas}
        </div>
        <div className="space-y-3">{controls}</div>
      </div>
      <p className="rounded-lg border border-rim/30 bg-white px-3 py-2 text-xs leading-5 text-ink-muted">
        {hint}
      </p>
    </div>
  );
}
